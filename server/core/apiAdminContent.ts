import {
  getSession,
  hasPermission,
  jsonResponse,
  logActivity,
  verifyCsrfAndOrigin,
} from "./auth";
import { generateId, isSafeUrl, sanitizeHtml, slugify } from "./security";
import type { AppContext, AuthUser } from "./types";

const ALLOWED_UPLOAD_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "application/pdf",
]);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await request.json();
    return typeof data === "object" && data !== null ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function getMediaType(mime: string): "image" | "video" | "document" {
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  return "document";
}

function asString(val: unknown, fallback = ""): string {
  return typeof val === "string" ? val.trim() : fallback;
}

function asBoolInt(val: unknown, fallback = 0): number {
  if (typeof val === "boolean") return val ? 1 : 0;
  if (typeof val === "number") return val ? 1 : 0;
  return fallback;
}

export async function requireAdminSession(
  request: Request,
  ctx: AppContext
): Promise<{ user: AuthUser } | { error: Response }> {
  const sess = await getSession(request, ctx);
  if (!sess) {
    return { error: jsonResponse({ error: "Autentikasi diperlukan" }, 401) };
  }
  if (!verifyCsrfAndOrigin(request, sess.csrfToken)) {
    return { error: jsonResponse({ error: "Validasi CSRF atau Origin gagal" }, 403) };
  }
  return { user: sess.user };
}

export async function handleAdminContentRoutes(
  request: Request,
  url: URL,
  ctx: AppContext
): Promise<Response | null> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // Dashboard Overview
  if (path === "/api/admin/dashboard" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "dashboard.view")) {
      return jsonResponse({ error: "Tidak memiliki izin melihat dashboard" }, 403);
    }

    const totalArticles = (await ctx.db.prepare("SELECT COUNT(*) as c FROM posts").first<{ c: number }>())?.c ?? 0;
    const publishedArticles = (await ctx.db.prepare("SELECT COUNT(*) as c FROM posts WHERE status = 'published'").first<{ c: number }>())?.c ?? 0;
    const draftArticles = (await ctx.db.prepare("SELECT COUNT(*) as c FROM posts WHERE status = 'draft'").first<{ c: number }>())?.c ?? 0;
    const scheduledArticles = (await ctx.db.prepare("SELECT COUNT(*) as c FROM posts WHERE status = 'scheduled'").first<{ c: number }>())?.c ?? 0;
    const totalPages = (await ctx.db.prepare("SELECT COUNT(*) as c FROM pages").first<{ c: number }>())?.c ?? 0;
    const totalMedia = (await ctx.db.prepare("SELECT COUNT(*) as c FROM media").first<{ c: number }>())?.c ?? 0;
    const totalGalleryPhotos = (await ctx.db.prepare("SELECT COUNT(*) as c FROM gallery_images").first<{ c: number }>())?.c ?? 0;
    const totalTeachers = (await ctx.db.prepare("SELECT COUNT(*) as c FROM teachers WHERE is_active = 1").first<{ c: number }>())?.c ?? 0;
    const totalAchievements = (await ctx.db.prepare("SELECT COUNT(*) as c FROM achievements").first<{ c: number }>())?.c ?? 0;

    const monthlyChart = await ctx.db
      .prepare(`
        SELECT strftime('%Y-%m', COALESCE(published_at, created_at)) as month,
               COUNT(*) as count
        FROM posts
        GROUP BY month
        ORDER BY month DESC
        LIMIT 6
      `)
      .all<{ month: string; count: number }>();

    const recentPosts = await ctx.db
      .prepare(`
        SELECT p.id, p.title, p.slug, p.status, p.published_at, p.created_at, p.updated_at,
               c.name as category_name, p.author_name
        FROM posts p
        LEFT JOIN categories c ON c.id = p.category_id
        ORDER BY p.created_at DESC
        LIMIT 5
      `)
      .all();

    const recentlyEdited = await ctx.db
      .prepare(`
        SELECT 'Artikel' as kind, id, title, updated_at, status FROM posts
        UNION ALL
        SELECT 'Halaman' as kind, id, title, updated_at, status FROM pages
        ORDER BY updated_at DESC
        LIMIT 6
      `)
      .all();

    const activities = await ctx.db
      .prepare("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 10")
      .all();

    return jsonResponse({
      stats: {
        totalArticles,
        publishedArticles,
        draftArticles,
        scheduledArticles,
        totalPages,
        totalMedia: totalMedia + totalGalleryPhotos,
        mediaLibraryCount: totalMedia,
        galleryPhotoCount: totalGalleryPhotos,
        totalTeachers,
        totalAchievements,
      },
      monthlyChart: [...monthlyChart.results].reverse(),
      recentPosts: recentPosts.results,
      recentlyEdited: recentlyEdited.results,
      activities: activities.results,
    });
  }

  // Categories CRUD
  if (path === "/api/admin/categories" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const res = await ctx.db
      .prepare(`
        SELECT c.*, (SELECT COUNT(*) FROM posts p WHERE p.category_id = c.id) as post_count
        FROM categories c
        ORDER BY c.name ASC
      `)
      .all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/categories" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "categories.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola kategori" }, 403);
    }
    const body = await readJson(request);
    const name = asString(body?.name);
    if (!name) return jsonResponse({ error: "Nama kategori wajib diisi" }, 400);
    const slug = slugify(asString(body?.slug) || name);
    const id = generateId();
    await ctx.db
      .prepare("INSERT INTO categories (id, name, slug, description, color) VALUES (?, ?, ?, ?, ?)")
      .bind(id, name, slug, asString(body?.description) || null, asString(body?.color, "#2563EB"))
      .run();
    await logActivity(ctx, auth.user, "create", "Kategori", id, name);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/categories/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "categories.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola kategori" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/categories/".length));
    if (method === "DELETE") {
      const existing = await ctx.db.prepare("SELECT name FROM categories WHERE id = ?").bind(id).first<{ name: string }>();
      await ctx.db.prepare("DELETE FROM categories WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Kategori", id, existing?.name || id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const name = asString(body?.name);
    if (!name) return jsonResponse({ error: "Nama kategori wajib diisi" }, 400);
    const slug = slugify(asString(body?.slug) || name);
    await ctx.db
      .prepare("UPDATE categories SET name = ?, slug = ?, description = ?, color = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(name, slug, asString(body?.description) || null, asString(body?.color, "#2563EB"), id)
      .run();
    await logActivity(ctx, auth.user, "update", "Kategori", id, name);
    return jsonResponse({ ok: true });
  }

  // Posts CRUD
  if (path === "/api/admin/posts" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "posts.view")) {
      return jsonResponse({ error: "Tidak memiliki izin melihat artikel" }, 403);
    }

    const search = (url.searchParams.get("search") || "").trim().toLowerCase();
    const categoryId = url.searchParams.get("category_id") || "";
    const status = url.searchParams.get("status") || "";
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit") || "10", 10) || 10));
    const offset = (page - 1) * limit;

    const where: string[] = ["1=1"];
    const params: unknown[] = [];

    if (auth.user.role_slug === "author" && !hasPermission(auth.user, "posts.edit")) {
      where.push("p.author_id = ?");
      params.push(auth.user.id);
    }
    if (categoryId && categoryId !== "all") {
      where.push("p.category_id = ?");
      params.push(categoryId);
    }
    if (status && status !== "all") {
      where.push("p.status = ?");
      params.push(status);
    }
    if (search) {
      where.push("(LOWER(p.title) LIKE ? OR LOWER(COALESCE(p.excerpt, '')) LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const whereSql = where.join(" AND ");
    const totalRow = await ctx.db
      .prepare(`SELECT COUNT(*) as total FROM posts p WHERE ${whereSql}`)
      .bind(...params)
      .first<{ total: number }>();

    const rows = await ctx.db
      .prepare(`
        SELECT p.*, c.name as category_name
        FROM posts p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE ${whereSql}
        ORDER BY p.created_at DESC
        LIMIT ? OFFSET ?
      `)
      .bind(...params, limit, offset)
      .all<Record<string, unknown>>();

    // Attach tags
    const items = await Promise.all(
      rows.results.map(async (post) => {
        const tagRows = await ctx.db
          .prepare("SELECT t.name FROM post_tags pt JOIN tags t ON t.id = pt.tag_id WHERE pt.post_id = ?")
          .bind(post.id)
          .all<{ name: string }>();
        return { ...post, tags: tagRows.results.map((t) => t.name) };
      })
    );

    return jsonResponse({ items, total: totalRow?.total ?? 0, page, limit });
  }

  if (path === "/api/admin/posts" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "posts.create")) {
      return jsonResponse({ error: "Tidak memiliki izin membuat artikel" }, 403);
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    if (!title) return jsonResponse({ error: "Judul artikel wajib diisi" }, 400);

    let desiredStatus = asString(body?.status, "draft");
    if (!["draft", "published", "scheduled"].includes(desiredStatus)) {
      desiredStatus = "draft";
    }
    if ((desiredStatus === "published" || desiredStatus === "scheduled") && !hasPermission(auth.user, "posts.publish")) {
      desiredStatus = "draft";
    }

    const baseSlug = slugify(asString(body?.slug) || title);
    const existingSlug = await ctx.db.prepare("SELECT id FROM posts WHERE slug = ?").bind(baseSlug).first();
    const finalSlug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const featuredImage = asString(body?.featured_image) || null;
    const ogImage = asString(body?.og_image) || null;
    const canonicalUrl = asString(body?.canonical_url) || null;
    if (!isSafeUrl(featuredImage) || !isSafeUrl(ogImage) || !isSafeUrl(canonicalUrl)) {
      return jsonResponse({ error: "URL gambar atau canonical tidak valid" }, 400);
    }

    const postId = generateId();
    const safeContent = sanitizeHtml(typeof body?.content === "string" ? body.content : "");
    const publishedAt = desiredStatus === "published" ? (asString(body?.published_at) || new Date().toISOString()) : (asString(body?.published_at) || null);
    const scheduledAt = desiredStatus === "scheduled" ? (asString(body?.scheduled_at) || null) : null;

    await ctx.db
      .prepare(`
        INSERT INTO posts (
          id, title, slug, excerpt, content, featured_image, featured_image_alt,
          category_id, author_id, author_name, status, published_at, scheduled_at,
          meta_title, meta_description, canonical_url, og_title, og_description, og_image, no_index
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        postId,
        title,
        finalSlug,
        asString(body?.excerpt) || null,
        safeContent,
        featuredImage,
        asString(body?.featured_image_alt) || null,
        asString(body?.category_id) || null,
        auth.user.id,
        asString(body?.author_name) || auth.user.full_name,
        desiredStatus,
        publishedAt,
        scheduledAt,
        asString(body?.meta_title) || null,
        asString(body?.meta_description) || null,
        canonicalUrl,
        asString(body?.og_title) || null,
        asString(body?.og_description) || null,
        ogImage,
        asBoolInt(body?.no_index, 0)
      )
      .run();

    // Sync tags
    const tagsInput = Array.isArray(body?.tags) ? body.tags : [];
    for (const rawTag of tagsInput) {
      const tagName = asString(rawTag);
      if (!tagName) continue;
      const tSlug = slugify(tagName);
      let tagRow = await ctx.db.prepare("SELECT id FROM tags WHERE slug = ?").bind(tSlug).first<{ id: string }>();
      if (!tagRow) {
        const tagId = generateId();
        await ctx.db.prepare("INSERT INTO tags (id, name, slug) VALUES (?, ?, ?)").bind(tagId, tagName, tSlug).run();
        tagRow = { id: tagId };
      }
      await ctx.db.prepare("INSERT OR IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)").bind(postId, tagRow.id).run();
    }

    await logActivity(ctx, auth.user, "create", "Artikel", postId, title);
    return jsonResponse({ id: postId, slug: finalSlug }, 201);
  }

  if (path.startsWith("/api/admin/posts/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const id = decodeURIComponent(path.slice("/api/admin/posts/".length));

    const existing = await ctx.db
      .prepare("SELECT id, title, author_id, status FROM posts WHERE id = ?")
      .bind(id)
      .first<{ id: string; title: string; author_id: string | null; status: string }>();
    if (!existing) {
      return jsonResponse({ error: "Artikel tidak ditemukan" }, 404);
    }

    if (method === "DELETE") {
      const canDeleteAll = hasPermission(auth.user, "posts.delete");
      const isOwnDraft = existing.author_id === auth.user.id && hasPermission(auth.user, "posts.edit_own") && existing.status === "draft";
      if (!canDeleteAll && !isOwnDraft) {
        return jsonResponse({ error: "Tidak memiliki izin menghapus artikel ini" }, 403);
      }
      await ctx.db.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Artikel", id, existing.title);
      return jsonResponse({ ok: true });
    }

    const canEditAll = hasPermission(auth.user, "posts.edit");
    const canEditOwn = hasPermission(auth.user, "posts.edit_own") && existing.author_id === auth.user.id;
    if (!canEditAll && !canEditOwn) {
      return jsonResponse({ error: "Tidak memiliki izin mengedit artikel ini" }, 403);
    }

    const body = await readJson(request);
    const title = asString(body?.title);
    if (!title) return jsonResponse({ error: "Judul artikel wajib diisi" }, 400);

    let desiredStatus = asString(body?.status, existing.status);
    if (!["draft", "published", "scheduled"].includes(desiredStatus)) {
      desiredStatus = existing.status;
    }
    if ((desiredStatus === "published" || desiredStatus === "scheduled") && !hasPermission(auth.user, "posts.publish")) {
      desiredStatus = existing.status === "published" ? "published" : "draft";
    }

    const baseSlug = slugify(asString(body?.slug) || title);
    const conflict = await ctx.db.prepare("SELECT id FROM posts WHERE slug = ? AND id != ?").bind(baseSlug, id).first();
    const finalSlug = conflict ? `${baseSlug}-${id.slice(0, 4)}` : baseSlug;

    const featuredImage = asString(body?.featured_image) || null;
    const ogImage = asString(body?.og_image) || null;
    const canonicalUrl = asString(body?.canonical_url) || null;
    if (!isSafeUrl(featuredImage) || !isSafeUrl(ogImage) || !isSafeUrl(canonicalUrl)) {
      return jsonResponse({ error: "URL tidak valid" }, 400);
    }

    const safeContent = sanitizeHtml(typeof body?.content === "string" ? body.content : "");
    const publishedAt = desiredStatus === "published" ? (asString(body?.published_at) || new Date().toISOString()) : (asString(body?.published_at) || null);
    const scheduledAt = desiredStatus === "scheduled" ? (asString(body?.scheduled_at) || null) : null;

    await ctx.db
      .prepare(`
        UPDATE posts SET
          title = ?, slug = ?, excerpt = ?, content = ?,
          featured_image = ?, featured_image_alt = ?, category_id = ?,
          author_name = ?, status = ?, published_at = ?, scheduled_at = ?,
          meta_title = ?, meta_description = ?, canonical_url = ?,
          og_title = ?, og_description = ?, og_image = ?, no_index = ?,
          updated_at = datetime('now')
        WHERE id = ?
      `)
      .bind(
        title,
        finalSlug,
        asString(body?.excerpt) || null,
        safeContent,
        featuredImage,
        asString(body?.featured_image_alt) || null,
        asString(body?.category_id) || null,
        asString(body?.author_name) || auth.user.full_name,
        desiredStatus,
        publishedAt,
        scheduledAt,
        asString(body?.meta_title) || null,
        asString(body?.meta_description) || null,
        canonicalUrl,
        asString(body?.og_title) || null,
        asString(body?.og_description) || null,
        ogImage,
        asBoolInt(body?.no_index, 0),
        id
      )
      .run();

    if (Array.isArray(body?.tags)) {
      await ctx.db.prepare("DELETE FROM post_tags WHERE post_id = ?").bind(id).run();
      for (const rawTag of body.tags) {
        const tagName = asString(rawTag);
        if (!tagName) continue;
        const tSlug = slugify(tagName);
        let tagRow = await ctx.db.prepare("SELECT id FROM tags WHERE slug = ?").bind(tSlug).first<{ id: string }>();
        if (!tagRow) {
          const tagId = generateId();
          await ctx.db.prepare("INSERT INTO tags (id, name, slug) VALUES (?, ?, ?)").bind(tagId, tagName, tSlug).run();
          tagRow = { id: tagId };
        }
        await ctx.db.prepare("INSERT OR IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)").bind(id, tagRow.id).run();
      }
    }

    await logActivity(ctx, auth.user, "update", "Artikel", id, title);
    return jsonResponse({ ok: true, slug: finalSlug });
  }

  // Static Pages CRUD
  if (path === "/api/admin/pages" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "pages.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin melihat halaman statis" }, 403);
    }
    const res = await ctx.db.prepare("SELECT * FROM pages ORDER BY is_system DESC, title ASC").all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/pages" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "pages.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin membuat halaman statis" }, 403);
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    if (!title) return jsonResponse({ error: "Judul halaman wajib diisi" }, 400);
    const rawSlug = asString(body?.slug).replace(/^\/+/, "");
    const cleanSlug = rawSlug ? rawSlug.split("/").map(slugify).join("/") : slugify(title);
    const status = asString(body?.status, "published") === "draft" ? "draft" : "published";

    const id = generateId();
    await ctx.db
      .prepare(`
        INSERT INTO pages (
          id, title, slug, excerpt, content, featured_image, featured_image_alt,
          template, status, meta_title, meta_description, canonical_url,
          og_title, og_description, og_image, no_index, is_system
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
      `)
      .bind(
        id,
        title,
        cleanSlug,
        asString(body?.excerpt) || null,
        sanitizeHtml(typeof body?.content === "string" ? body.content : ""),
        asString(body?.featured_image) || null,
        asString(body?.featured_image_alt) || null,
        asString(body?.template, "default"),
        status,
        asString(body?.meta_title) || null,
        asString(body?.meta_description) || null,
        asString(body?.canonical_url) || null,
        asString(body?.og_title) || null,
        asString(body?.og_description) || null,
        asString(body?.og_image) || null,
        asBoolInt(body?.no_index, 0)
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Halaman", id, title);
    return jsonResponse({ id, slug: cleanSlug }, 201);
  }

  if (path.startsWith("/api/admin/pages/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "pages.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola halaman statis" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/pages/".length));
    const existing = await ctx.db
      .prepare("SELECT id, title, slug, is_system FROM pages WHERE id = ?")
      .bind(id)
      .first<{ id: string; title: string; slug: string; is_system: number }>();
    if (!existing) return jsonResponse({ error: "Halaman tidak ditemukan" }, 404);

    if (method === "DELETE") {
      if (existing.is_system === 1) {
        return jsonResponse({ error: "Halaman sistem inti tidak boleh dihapus untuk menjaga URL website publik." }, 400);
      }
      await ctx.db.prepare("DELETE FROM pages WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Halaman", id, existing.title);
      return jsonResponse({ ok: true });
    }

    const body = await readJson(request);
    const title = asString(body?.title) || existing.title;
    const rawSlug = asString(body?.slug).replace(/^\/+/, "");
    // Preserve system page slugs unless explicitly valid
    const cleanSlug = existing.is_system === 1
      ? existing.slug
      : (rawSlug ? rawSlug.split("/").map(slugify).join("/") : existing.slug);
    const status = asString(body?.status, "published") === "draft" ? "draft" : "published";

    await ctx.db
      .prepare(`
        UPDATE pages SET
          title = ?, slug = ?, excerpt = ?, content = ?,
          featured_image = ?, featured_image_alt = ?, template = ?, status = ?,
          meta_title = ?, meta_description = ?, canonical_url = ?,
          og_title = ?, og_description = ?, og_image = ?, no_index = ?,
          updated_at = datetime('now')
        WHERE id = ?
      `)
      .bind(
        title,
        cleanSlug,
        asString(body?.excerpt) || null,
        sanitizeHtml(typeof body?.content === "string" ? body.content : ""),
        asString(body?.featured_image) || null,
        asString(body?.featured_image_alt) || null,
        asString(body?.template, "default"),
        status,
        asString(body?.meta_title) || null,
        asString(body?.meta_description) || null,
        asString(body?.canonical_url) || null,
        asString(body?.og_title) || null,
        asString(body?.og_description) || null,
        asString(body?.og_image) || null,
        asBoolInt(body?.no_index, 0),
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Halaman", id, title);
    return jsonResponse({ ok: true, slug: cleanSlug });
  }

  // Media Library
  if (path === "/api/admin/media" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const type = url.searchParams.get("type") || "all";
    const search = (url.searchParams.get("search") || "").trim().toLowerCase();

    const where: string[] = ["1=1"];
    const params: unknown[] = [];
    if (type !== "all") {
      where.push("media_type = ?");
      params.push(type);
    }
    if (search) {
      where.push("(LOWER(original_name) LIKE ? OR LOWER(COALESCE(alt_text, '')) LIKE ? OR LOWER(COALESCE(caption, '')) LIKE ?)");
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    const res = await ctx.db
      .prepare(`SELECT * FROM media WHERE ${where.join(" AND ")} ORDER BY created_at DESC`)
      .bind(...params)
      .all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/media/upload" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "media.upload")) {
      return jsonResponse({ error: "Tidak memiliki izin mengunggah media" }, 403);
    }

    const formData = await request.formData();
    const files = formData.getAll("files").filter((f): f is File => f instanceof File);
    const singleFile = formData.get("file");
    if (singleFile instanceof File) files.push(singleFile);

    if (files.length === 0) {
      return jsonResponse({ error: "Tidak ada file yang diunggah" }, 400);
    }

    const altText = asString(formData.get("alt_text"));
    const caption = asString(formData.get("caption"));
    const widthVal = parseInt(asString(formData.get("width")), 10) || null;
    const heightVal = parseInt(asString(formData.get("height")), 10) || null;
    const uploaded: Array<Record<string, unknown>> = [];

    for (const file of files) {
      if (!ALLOWED_UPLOAD_MIME.has(file.type)) {
        return jsonResponse({ error: `Tipe file ${file.type || "tidak dikenal"} tidak diizinkan` }, 400);
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return jsonResponse({ error: `Ukuran file ${file.name} melebihi batas 10 MB` }, 400);
      }

      const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
      const id = generateId();
      const safeName = `${Date.now()}-${id.slice(0, 8)}.${ext}`;
      const r2Key = `uploads/${safeName}`;
      const mediaUrl = `/media/${r2Key}`;
      const bytes = new Uint8Array(await file.arrayBuffer());

      await ctx.storage.put(r2Key, bytes, file.type);

      const mediaType = getMediaType(file.type);
      await ctx.db
        .prepare(`
          INSERT INTO media (
            id, filename, original_name, r2_key, url, mime_type, media_type,
            size_bytes, width, height, alt_text, caption, uploaded_by
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `)
        .bind(
          id,
          safeName,
          file.name,
          r2Key,
          mediaUrl,
          file.type,
          mediaType,
          file.size,
          widthVal,
          heightVal,
          altText || file.name,
          caption || null,
          auth.user.id
        )
        .run();

      uploaded.push({
        id,
        filename: safeName,
        original_name: file.name,
        url: mediaUrl,
        mime_type: file.type,
        media_type: mediaType,
        size_bytes: file.size,
        width: widthVal,
        height: heightVal,
        alt_text: altText || file.name,
        caption: caption || null,
      });
    }

    await logActivity(ctx, auth.user, "upload", "Media", uploaded[0]?.id as string, `${uploaded.length} file media`);
    return jsonResponse({ items: uploaded }, 201);
  }

  if (path.startsWith("/api/admin/media/") && (method === "PATCH" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const id = decodeURIComponent(path.slice("/api/admin/media/".length));
    const mediaRow = await ctx.db
      .prepare("SELECT * FROM media WHERE id = ?")
      .bind(id)
      .first<{ id: string; r2_key: string; url: string; original_name: string }>();

    if (!mediaRow) return jsonResponse({ error: "Media tidak ditemukan" }, 404);

    if (method === "PATCH") {
      if (!hasPermission(auth.user, "media.upload")) {
        return jsonResponse({ error: "Tidak memiliki izin memperbarui metadata media" }, 403);
      }
      const body = await readJson(request);
      await ctx.db
        .prepare("UPDATE media SET alt_text = ?, caption = ? WHERE id = ?")
        .bind(asString(body?.alt_text) || null, asString(body?.caption) || null, id)
        .run();
      return jsonResponse({ ok: true });
    }

    if (!hasPermission(auth.user, "media.delete")) {
      return jsonResponse({ error: "Tidak memiliki izin menghapus media" }, 403);
    }

    // Check if media URL is currently used in content
    const force = url.searchParams.get("force") === "true";
    const inUseBy: string[] = [];
    const postUse = await ctx.db
      .prepare("SELECT title FROM posts WHERE featured_image = ? OR og_image = ? OR content LIKE ? LIMIT 3")
      .bind(mediaRow.url, mediaRow.url, `%${mediaRow.url}%`)
      .all<{ title: string }>();
    for (const r of postUse.results) inUseBy.push(`Artikel: ${r.title}`);

    const pageUse = await ctx.db
      .prepare("SELECT title FROM pages WHERE featured_image = ? OR content LIKE ? LIMIT 3")
      .bind(mediaRow.url, `%${mediaRow.url}%`)
      .all<{ title: string }>();
    for (const r of pageUse.results) inUseBy.push(`Halaman: ${r.title}`);

    const galUse = await ctx.db
      .prepare("SELECT title FROM gallery_images WHERE image_url = ? OR media_id = ? LIMIT 3")
      .bind(mediaRow.url, id)
      .all<{ title: string }>();
    for (const r of galUse.results) inUseBy.push(`Galeri: ${r.title}`);

    if (inUseBy.length > 0 && !force) {
      return jsonResponse(
        {
          error: "File media ini sedang digunakan oleh konten website.",
          inUseBy,
          requiresForce: true,
        },
        409
      );
    }

    if (!mediaRow.r2_key.startsWith("seed/")) {
      await ctx.storage.delete(mediaRow.r2_key);
    }
    await ctx.db.prepare("DELETE FROM media WHERE id = ?").bind(id).run();
    await logActivity(ctx, auth.user, "delete", "Media", id, mediaRow.original_name);
    return jsonResponse({ ok: true });
  }

  // Gallery Albums & Images
  if (path === "/api/admin/gallery/albums" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const albums = await ctx.db
      .prepare(`
        SELECT ga.*, (SELECT COUNT(*) FROM gallery_images gi WHERE gi.album_id = ga.id) as photo_count
        FROM gallery_albums ga
        ORDER BY ga.sort_order ASC, ga.created_at DESC
      `)
      .all();
    const images = await ctx.db
      .prepare("SELECT * FROM gallery_images ORDER BY sort_order ASC, created_at DESC")
      .all();
    return jsonResponse({ albums: albums.results, images: images.results });
  }

  if (path === "/api/admin/gallery/albums" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "gallery.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola galeri" }, 403);
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    if (!title) return jsonResponse({ error: "Judul album wajib diisi" }, 400);
    const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
    const id = generateId();
    await ctx.db
      .prepare("INSERT INTO gallery_albums (id, title, slug, description, category, event_date, cover_image_url, is_published, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(
        id,
        title,
        slug,
        asString(body?.description) || null,
        asString(body?.category, "Kegiatan"),
        asString(body?.event_date) || null,
        asString(body?.cover_image_url) || null,
        asBoolInt(body?.is_published, 1),
        Number(body?.sort_order) || 0
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Galeri Album", id, title);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/gallery/albums/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "gallery.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola galeri" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/gallery/albums/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM gallery_albums WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Galeri Album", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    if (!title) return jsonResponse({ error: "Judul album wajib diisi" }, 400);
    await ctx.db
      .prepare("UPDATE gallery_albums SET title = ?, description = ?, category = ?, event_date = ?, cover_image_url = ?, is_published = ?, sort_order = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(
        title,
        asString(body?.description) || null,
        asString(body?.category, "Kegiatan"),
        asString(body?.event_date) || null,
        asString(body?.cover_image_url) || null,
        asBoolInt(body?.is_published, 1),
        Number(body?.sort_order) || 0,
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Galeri Album", id, title);
    return jsonResponse({ ok: true });
  }

  if (path === "/api/admin/gallery/images" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "gallery.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola galeri" }, 403);
    }
    const body = await readJson(request);
    const albumId = asString(body?.album_id);
    if (!albumId) return jsonResponse({ error: "Album wajib dipilih" }, 400);

    // Support batch items array or single item
    const itemsList = Array.isArray(body?.items)
      ? body.items
      : [{
          title: body?.title,
          description: body?.description,
          image_url: body?.image_url,
          alt_text: body?.alt_text,
          media_id: body?.media_id,
          media_kind: body?.media_kind,
          video_url: body?.video_url,
          sort_order: body?.sort_order,
          is_published: body?.is_published,
        }];

    const insertedIds: string[] = [];
    for (let i = 0; i < itemsList.length; i++) {
      const item = itemsList[i] as Record<string, unknown>;
      const imageUrl = asString(item?.image_url);
      if (!imageUrl || !isSafeUrl(imageUrl)) continue;
      const id = generateId();
      await ctx.db
        .prepare("INSERT INTO gallery_images (id, album_id, media_id, title, description, image_url, alt_text, media_kind, video_url, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(
          id,
          albumId,
          asString(item?.media_id) || null,
          asString(item?.title, "Dokumentasi Sekolah"),
          asString(item?.description) || null,
          imageUrl,
          asString(item?.alt_text) || asString(item?.title, "Dokumentasi Sekolah"),
          asString(item?.media_kind, "photo") === "video" ? "video" : "photo",
          asString(item?.video_url) || null,
          Number(item?.sort_order) || i + 1,
          asBoolInt(item?.is_published, 1)
        )
        .run();
      insertedIds.push(id);
    }

    await logActivity(ctx, auth.user, "create", "Galeri Foto", albumId, `${insertedIds.length} item galeri`);
    return jsonResponse({ ids: insertedIds }, 201);
  }

  if (path.startsWith("/api/admin/gallery/images/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "gallery.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola galeri" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/gallery/images/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM gallery_images WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Galeri Foto", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    await ctx.db
      .prepare("UPDATE gallery_images SET title = ?, description = ?, image_url = ?, alt_text = ?, media_kind = ?, video_url = ?, sort_order = ?, is_published = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(
        asString(body?.title, "Dokumentasi"),
        asString(body?.description) || null,
        asString(body?.image_url),
        asString(body?.alt_text) || null,
        asString(body?.media_kind, "photo") === "video" ? "video" : "photo",
        asString(body?.video_url) || null,
        Number(body?.sort_order) || 0,
        asBoolInt(body?.is_published, 1),
        id
      )
      .run();
    return jsonResponse({ ok: true });
  }

  // Achievements CRUD
  if (path === "/api/admin/achievements" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const scope = url.searchParams.get("scope");
    const res = scope
      ? await ctx.db.prepare("SELECT * FROM achievements WHERE scope = ? ORDER BY achieved_date DESC, created_at DESC").bind(scope).all()
      : await ctx.db.prepare("SELECT * FROM achievements ORDER BY achieved_date DESC, created_at DESC").all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/achievements" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "achievements.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola prestasi" }, 403);
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    const recipient = asString(body?.recipient_name);
    if (!title || !recipient) return jsonResponse({ error: "Nama prestasi dan penerima wajib diisi" }, 400);
    const id = generateId();
    await ctx.db
      .prepare(`
        INSERT INTO achievements (
          id, title, recipient_name, category, scope, level, competition_name,
          organizer, achieved_date, description, image_url, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        id,
        title,
        recipient,
        asString(body?.category, "Akademik"),
        asString(body?.scope, "siswa") === "sekolah" ? "sekolah" : "siswa",
        asString(body?.level, "Kabupaten/Kota"),
        asString(body?.competition_name) || null,
        asString(body?.organizer) || null,
        asString(body?.achieved_date) || null,
        asString(body?.description) || null,
        asString(body?.image_url) || null,
        asBoolInt(body?.is_published, 1)
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Prestasi", id, title);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/achievements/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "achievements.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola prestasi" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/achievements/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM achievements WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Prestasi", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const title = asString(body?.title);
    const recipient = asString(body?.recipient_name);
    if (!title || !recipient) return jsonResponse({ error: "Nama prestasi dan penerima wajib diisi" }, 400);
    await ctx.db
      .prepare(`
        UPDATE achievements SET
          title = ?, recipient_name = ?, category = ?, scope = ?, level = ?,
          competition_name = ?, organizer = ?, achieved_date = ?, description = ?,
          image_url = ?, is_published = ?, updated_at = datetime('now')
        WHERE id = ?
      `)
      .bind(
        title,
        recipient,
        asString(body?.category, "Akademik"),
        asString(body?.scope, "siswa") === "sekolah" ? "sekolah" : "siswa",
        asString(body?.level, "Kabupaten/Kota"),
        asString(body?.competition_name) || null,
        asString(body?.organizer) || null,
        asString(body?.achieved_date) || null,
        asString(body?.description) || null,
        asString(body?.image_url) || null,
        asBoolInt(body?.is_published, 1),
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Prestasi", id, title);
    return jsonResponse({ ok: true });
  }

  return null;
}
