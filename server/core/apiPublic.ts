import { jsonResponse } from "./auth";
import type { AppContext } from "./types";

async function publishDueScheduledPosts(ctx: AppContext): Promise<void> {
  const nowIso = new Date().toISOString();
  await ctx.db
    .prepare(
      "UPDATE posts SET status = 'published', published_at = COALESCE(published_at, scheduled_at, ?), updated_at = ? WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?"
    )
    .bind(nowIso, nowIso, nowIso)
    .run();
}

export async function handlePublicRoutes(
  request: Request,
  url: URL,
  ctx: AppContext
): Promise<Response | null> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // Dynamic Media Serving (from R2 or local filesystem)
  if (method === "GET" && path.startsWith("/media/")) {
    const key = decodeURIComponent(path.slice("/media/".length));
    if (!key || key.includes("..")) {
      return new Response("Invalid media key", { status: 400 });
    }
    const obj = await ctx.storage.get(key);
    if (!obj) {
      return new Response("Media not found", { status: 404 });
    }
    return new Response(obj.body as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": obj.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  // Dynamic Robots.txt
  if (method === "GET" && path === "/robots.txt") {
    const indexingSetting = await ctx.db
      .prepare("SELECT value FROM site_settings WHERE key = 'robots_allow_indexing'")
      .first<{ value: string }>();
    const baseSetting = await ctx.db
      .prepare("SELECT value FROM site_settings WHERE key = 'canonical_base_url'")
      .first<{ value: string }>();
    const allow = indexingSetting?.value !== "false";
    const baseUrl = (baseSetting?.value || url.origin).replace(/\/+$/, "");

    const body = allow
      ? `User-agent: *\nAllow: /\nDisallow: /manage\nDisallow: /auth\n\nSitemap: ${baseUrl}/sitemap.xml\n`
      : `User-agent: *\nDisallow: /\n`;

    return new Response(body, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // Dynamic XML Sitemap
  if (method === "GET" && path === "/sitemap.xml") {
    await publishDueScheduledPosts(ctx);
    const baseSetting = await ctx.db
      .prepare("SELECT value FROM site_settings WHERE key = 'canonical_base_url'")
      .first<{ value: string }>();
    const baseUrl = (baseSetting?.value || url.origin).replace(/\/+$/, "");

    const pagesRes = await ctx.db
      .prepare("SELECT slug, updated_at FROM pages WHERE status = 'published' AND no_index = 0")
      .all<{ slug: string; updated_at: string }>();
    const postsRes = await ctx.db
      .prepare("SELECT slug, updated_at FROM posts WHERE status = 'published' AND no_index = 0")
      .all<{ slug: string; updated_at: string }>();

    const staticRoutes = ["/", "/ppdb", "/berita", "/galeri", "/prestasi", "/profil/guru-staff", "/akademik/kalender", "/akademik/jadwal"];
    const urls: Array<{ loc: string; lastmod?: string }> = staticRoutes.map((r) => ({ loc: `${baseUrl}${r}` }));

    for (const p of pagesRes.results) {
      const cleanSlug = p.slug.replace(/^\/+/, "");
      urls.push({ loc: `${baseUrl}/${cleanSlug}`, lastmod: p.updated_at.slice(0, 10) });
    }
    for (const post of postsRes.results) {
      urls.push({ loc: `${baseUrl}/berita/${post.slug}`, lastmod: post.updated_at.slice(0, 10) });
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u.loc.replace(/&/g, "&amp;")}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`)
      .join("\n")}\n</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  if (method !== "GET") return null;

  if (path === "/api/health") {
    return jsonResponse({ ok: true, service: "sd-cerah-nusantara-cms" });
  }

  // Site bundle: school profile + settings + active menus + ppdb summary
  if (path === "/api/public/site") {
    const profile = await ctx.db.prepare("SELECT * FROM school_profile WHERE id = 'main'").first();
    const settingsRes = await ctx.db.prepare("SELECT key, value, group_name FROM site_settings").all<{ key: string; value: string; group_name: string }>();
    const menusRes = await ctx.db
      .prepare("SELECT * FROM navigation_menus WHERE is_active = 1 ORDER BY sort_order ASC, created_at ASC")
      .all<Record<string, unknown>>();
    const ppdb = await ctx.db.prepare("SELECT * FROM ppdb_settings WHERE id = 'main'").first();
    const categoriesRes = await ctx.db.prepare("SELECT * FROM categories ORDER BY name ASC").all();

    const settings: Record<string, string> = {};
    for (const s of settingsRes.results) {
      settings[s.key] = s.value;
    }

    return jsonResponse({
      profile,
      settings,
      menus: menusRes.results,
      ppdb,
      categories: categoriesRes.results,
    });
  }

  // Public Posts list
  if (path === "/api/public/posts") {
    await publishDueScheduledPosts(ctx);
    const search = (url.searchParams.get("search") || "").trim().toLowerCase();
    const category = (url.searchParams.get("category") || "").trim();
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit") || "12", 10) || 12));
    const offset = (page - 1) * limit;

    const where: string[] = ["p.status = 'published'"];
    const params: unknown[] = [];

    if (category && category !== "Semua") {
      where.push("(c.slug = ? OR c.name = ?)");
      params.push(category, category);
    }
    if (search) {
      where.push("(LOWER(p.title) LIKE ? OR LOWER(COALESCE(p.excerpt, '')) LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const whereSql = where.join(" AND ");
    const countRow = await ctx.db
      .prepare(`SELECT COUNT(*) as total FROM posts p LEFT JOIN categories c ON c.id = p.category_id WHERE ${whereSql}`)
      .bind(...params)
      .first<{ total: number }>();

    const rows = await ctx.db
      .prepare(`
        SELECT p.*, c.name as category_name, c.slug as category_slug, c.color as category_color
        FROM posts p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE ${whereSql}
        ORDER BY COALESCE(p.published_at, p.created_at) DESC
        LIMIT ? OFFSET ?
      `)
      .bind(...params, limit, offset)
      .all();

    return jsonResponse({
      items: rows.results,
      total: countRow?.total ?? 0,
      page,
      limit,
    });
  }

  // Single published post by slug
  if (path.startsWith("/api/public/posts/")) {
    await publishDueScheduledPosts(ctx);
    const slug = decodeURIComponent(path.slice("/api/public/posts/".length));
    const post = await ctx.db
      .prepare(`
        SELECT p.*, c.name as category_name, c.slug as category_slug, c.color as category_color
        FROM posts p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE p.slug = ? AND p.status = 'published'
        LIMIT 1
      `)
      .bind(slug)
      .first<Record<string, unknown>>();

    if (!post) {
      return jsonResponse({ error: "Artikel tidak ditemukan" }, 404);
    }

    await ctx.db.prepare("UPDATE posts SET views = views + 1 WHERE id = ?").bind(post.id).run();

    const tagsRes = await ctx.db
      .prepare("SELECT t.id, t.name, t.slug FROM post_tags pt JOIN tags t ON t.id = pt.tag_id WHERE pt.post_id = ?")
      .bind(post.id)
      .all();

    const relatedRes = await ctx.db
      .prepare(`
        SELECT p.id, p.title, p.slug, p.excerpt, p.featured_image, p.featured_image_alt, p.published_at, p.created_at,
               c.name as category_name
        FROM posts p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE p.status = 'published' AND p.id != ? AND (? IS NULL OR p.category_id = ?)
        ORDER BY COALESCE(p.published_at, p.created_at) DESC
        LIMIT 3
      `)
      .bind(post.id, post.category_id ?? null, post.category_id ?? null)
      .all();

    return jsonResponse({
      post: { ...post, tags: tagsRes.results },
      related: relatedRes.results,
    });
  }

  // Public Static Page by slug (via query ?slug= or path)
  if (path === "/api/public/pages" || path.startsWith("/api/public/pages/")) {
    const slug = path === "/api/public/pages"
      ? (url.searchParams.get("slug") || "").replace(/^\/+/, "")
      : decodeURIComponent(path.slice("/api/public/pages/".length)).replace(/^\/+/, "");

    if (!slug) {
      const allPages = await ctx.db
        .prepare("SELECT id, title, slug, excerpt, template, updated_at FROM pages WHERE status = 'published' ORDER BY title ASC")
        .all();
      return jsonResponse({ items: allPages.results });
    }

    const pageRow = await ctx.db
      .prepare("SELECT * FROM pages WHERE slug = ? AND status = 'published' LIMIT 1")
      .bind(slug)
      .first();

    if (!pageRow) {
      return jsonResponse({ error: "Halaman tidak ditemukan" }, 404);
    }
    return jsonResponse({ page: pageRow });
  }

  // Public Teachers
  if (path === "/api/public/teachers") {
    const res = await ctx.db
      .prepare("SELECT * FROM teachers WHERE is_active = 1 ORDER BY sort_order ASC, full_name ASC")
      .all();
    return jsonResponse({ items: res.results });
  }

  // Public Facilities
  if (path === "/api/public/facilities") {
    const res = await ctx.db
      .prepare("SELECT * FROM facilities WHERE is_active = 1 ORDER BY sort_order ASC, name ASC")
      .all();
    return jsonResponse({ items: res.results });
  }

  // Public Gallery (published albums & images)
  if (path === "/api/public/gallery") {
    const albumsRes = await ctx.db
      .prepare("SELECT * FROM gallery_albums WHERE is_published = 1 ORDER BY sort_order ASC, event_date DESC, created_at DESC")
      .all();
    const imagesRes = await ctx.db
      .prepare(`
        SELECT gi.*, ga.title as album_title, ga.category as album_category
        FROM gallery_images gi
        JOIN gallery_albums ga ON ga.id = gi.album_id
        WHERE gi.is_published = 1 AND ga.is_published = 1
        ORDER BY gi.sort_order ASC, gi.created_at DESC
      `)
      .all();
    return jsonResponse({
      albums: albumsRes.results,
      images: imagesRes.results,
    });
  }

  // Public Achievements
  if (path === "/api/public/achievements") {
    const scope = url.searchParams.get("scope");
    const category = url.searchParams.get("category");
    const where: string[] = ["is_published = 1"];
    const params: unknown[] = [];
    if (scope && (scope === "siswa" || scope === "sekolah")) {
      where.push("scope = ?");
      params.push(scope);
    }
    if (category && category !== "Semua") {
      where.push("category = ?");
      params.push(category);
    }
    const res = await ctx.db
      .prepare(`SELECT * FROM achievements WHERE ${where.join(" AND ")} ORDER BY achieved_date DESC, created_at DESC`)
      .bind(...params)
      .all();
    return jsonResponse({ items: res.results });
  }

  // Public PPDB
  if (path === "/api/public/ppdb") {
    const ppdb = await ctx.db.prepare("SELECT * FROM ppdb_settings WHERE id = 'main'").first();
    return jsonResponse({ ppdb });
  }

  return null;
}
