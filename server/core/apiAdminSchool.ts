import { hasPermission, jsonResponse, logActivity } from "./auth";
import { requireAdminSession } from "./apiAdminContent";
import { generateId, hashPassword, isSafeUrl } from "./security";
import type { AppContext } from "./types";

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await request.json();
    return typeof data === "object" && data !== null ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function asString(val: unknown, fallback = ""): string {
  return typeof val === "string" ? val.trim() : fallback;
}

function asBoolInt(val: unknown, fallback = 1): number {
  if (typeof val === "boolean") return val ? 1 : 0;
  if (typeof val === "number") return val ? 1 : 0;
  return fallback;
}

export async function handleAdminSchoolRoutes(
  request: Request,
  url: URL,
  ctx: AppContext
): Promise<Response | null> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // School Profile
  if (path === "/api/admin/school-profile" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const profile = await ctx.db.prepare("SELECT * FROM school_profile WHERE id = 'main'").first();
    return jsonResponse({ profile });
  }

  if (path === "/api/admin/school-profile" && method === "PUT") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "profile.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengubah profil sekolah" }, 403);
    }
    const body = await readJson(request);
    if (!body) return jsonResponse({ error: "Data tidak valid" }, 400);

    const existing = await ctx.db.prepare("SELECT * FROM school_profile WHERE id = 'main'").first<Record<string, unknown>>();
    if (!existing) return jsonResponse({ error: "Profil sekolah belum diinisialisasi" }, 404);

    const missionsJson = Array.isArray(body.missions)
      ? JSON.stringify(body.missions)
      : (typeof body.missions_json === "string" ? body.missions_json : String(existing.missions_json || "[]"));
    const goalsJson = Array.isArray(body.goals)
      ? JSON.stringify(body.goals)
      : (typeof body.goals_json === "string" ? body.goals_json : String(existing.goals_json || "[]"));

    await ctx.db
      .prepare(`
        UPDATE school_profile SET
          school_name = ?, npsn = ?, accreditation = ?, founded_year = ?, land_area = ?, curriculum = ?,
          address = ?, phone = ?, email = ?, website = ?, operational_hours = ?,
          logo_url = ?, building_photo_url = ?, history_text = ?,
          vision = ?, missions_json = ?, goals_json = ?,
          principal_name = ?, principal_title = ?, principal_photo_url = ?, principal_greeting = ?, principal_education = ?,
          student_count = ?, classroom_count = ?, updated_at = datetime('now')
        WHERE id = 'main'
      `)
      .bind(
        asString(body.school_name, String(existing.school_name || "")),
        asString(body.npsn, String(existing.npsn || "")),
        asString(body.accreditation, String(existing.accreditation || "")),
        asString(body.founded_year, String(existing.founded_year || "")),
        asString(body.land_area, String(existing.land_area || "")),
        asString(body.curriculum, String(existing.curriculum || "")),
        asString(body.address, String(existing.address || "")),
        asString(body.phone, String(existing.phone || "")),
        asString(body.email, String(existing.email || "")),
        asString(body.website, String(existing.website || "")),
        asString(body.operational_hours, String(existing.operational_hours || "")),
        asString(body.logo_url, String(existing.logo_url || "")),
        asString(body.building_photo_url, String(existing.building_photo_url || "")),
        typeof body.history_text === "string" ? body.history_text : String(existing.history_text || ""),
        typeof body.vision === "string" ? body.vision : String(existing.vision || ""),
        missionsJson,
        goalsJson,
        asString(body.principal_name, String(existing.principal_name || "")),
        asString(body.principal_title, String(existing.principal_title || "")),
        asString(body.principal_photo_url, String(existing.principal_photo_url || "")),
        typeof body.principal_greeting === "string" ? body.principal_greeting : String(existing.principal_greeting || ""),
        asString(body.principal_education, String(existing.principal_education || "")),
        asString(body.student_count, String(existing.student_count || "450+")),
        asString(body.classroom_count, String(existing.classroom_count || "18"))
      )
      .run();

    await logActivity(ctx, auth.user, "update", "Profil Sekolah", "main", "Profil Sekolah diperbarui");
    return jsonResponse({ ok: true });
  }

  // Teachers & Staff CRUD
  if (path === "/api/admin/teachers" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const res = await ctx.db.prepare("SELECT * FROM teachers ORDER BY sort_order ASC, full_name ASC").all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/teachers" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "profile.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola guru & staf" }, 403);
    }
    const body = await readJson(request);
    const fullName = asString(body?.full_name);
    const position = asString(body?.position);
    if (!fullName || !position) return jsonResponse({ error: "Nama lengkap dan jabatan wajib diisi" }, 400);
    const id = generateId();
    await ctx.db
      .prepare("INSERT INTO teachers (id, full_name, nip, position, category, subject, education, bio, photo_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(
        id,
        fullName,
        asString(body?.nip) || null,
        position,
        asString(body?.category, "guru_kelas"),
        asString(body?.subject) || null,
        asString(body?.education) || null,
        asString(body?.bio) || null,
        asString(body?.photo_url) || null,
        asBoolInt(body?.is_active, 1),
        Number(body?.sort_order) || 0
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Guru & Staf", id, fullName);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/teachers/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "profile.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola guru & staf" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/teachers/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM teachers WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Guru & Staf", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const fullName = asString(body?.full_name);
    const position = asString(body?.position);
    if (!fullName || !position) return jsonResponse({ error: "Nama lengkap dan jabatan wajib diisi" }, 400);
    await ctx.db
      .prepare("UPDATE teachers SET full_name = ?, nip = ?, position = ?, category = ?, subject = ?, education = ?, bio = ?, photo_url = ?, is_active = ?, sort_order = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(
        fullName,
        asString(body?.nip) || null,
        position,
        asString(body?.category, "guru_kelas"),
        asString(body?.subject) || null,
        asString(body?.education) || null,
        asString(body?.bio) || null,
        asString(body?.photo_url) || null,
        asBoolInt(body?.is_active, 1),
        Number(body?.sort_order) || 0,
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Guru & Staf", id, fullName);
    return jsonResponse({ ok: true });
  }

  // Facilities CRUD
  if (path === "/api/admin/facilities" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const res = await ctx.db.prepare("SELECT * FROM facilities ORDER BY sort_order ASC, name ASC").all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/facilities" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "profile.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola fasilitas" }, 403);
    }
    const body = await readJson(request);
    const name = asString(body?.name);
    if (!name) return jsonResponse({ error: "Nama fasilitas wajib diisi" }, 400);
    const id = generateId();
    await ctx.db
      .prepare("INSERT INTO facilities (id, name, category, description, capacity, condition, photo_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(
        id,
        name,
        asString(body?.category, "Ruang Belajar"),
        asString(body?.description) || null,
        asString(body?.capacity) || null,
        asString(body?.condition, "Baik"),
        asString(body?.photo_url) || null,
        asBoolInt(body?.is_active, 1),
        Number(body?.sort_order) || 0
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Fasilitas", id, name);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/facilities/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "profile.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola fasilitas" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/facilities/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM facilities WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Fasilitas", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const name = asString(body?.name);
    if (!name) return jsonResponse({ error: "Nama fasilitas wajib diisi" }, 400);
    await ctx.db
      .prepare("UPDATE facilities SET name = ?, category = ?, description = ?, capacity = ?, condition = ?, photo_url = ?, is_active = ?, sort_order = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(
        name,
        asString(body?.category, "Ruang Belajar"),
        asString(body?.description) || null,
        asString(body?.capacity) || null,
        asString(body?.condition, "Baik"),
        asString(body?.photo_url) || null,
        asBoolInt(body?.is_active, 1),
        Number(body?.sort_order) || 0,
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Fasilitas", id, name);
    return jsonResponse({ ok: true });
  }

  // PPDB Settings
  if (path === "/api/admin/ppdb" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const ppdb = await ctx.db.prepare("SELECT * FROM ppdb_settings WHERE id = 'main'").first();
    return jsonResponse({ ppdb });
  }

  if (path === "/api/admin/ppdb" && method === "PUT") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "ppdb.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola PPDB" }, 403);
    }
    const body = await readJson(request);
    if (!body) return jsonResponse({ error: "Data tidak valid" }, 400);

    const existing = await ctx.db.prepare("SELECT * FROM ppdb_settings WHERE id = 'main'").first<Record<string, unknown>>();
    if (!existing) return jsonResponse({ error: "Data PPDB tidak ditemukan" }, 404);

    const reqJson = Array.isArray(body.requirements)
      ? JSON.stringify(body.requirements)
      : (typeof body.requirements_json === "string" ? body.requirements_json : String(existing.requirements_json || "[]"));
    const schedJson = Array.isArray(body.schedule)
      ? JSON.stringify(body.schedule)
      : (typeof body.schedule_json === "string" ? body.schedule_json : String(existing.schedule_json || "[]"));

    const regUrl = asString(body.registration_url, String(existing.registration_url || ""));
    if (!isSafeUrl(regUrl)) return jsonResponse({ error: "Link pendaftaran eksternal tidak valid" }, 400);

    await ctx.db
      .prepare(`
        UPDATE ppdb_settings SET
          academic_year = ?, title = ?, description = ?,
          requirements_json = ?, schedule_json = ?,
          quota = ?, contact_info = ?, registration_url = ?, banner_image_url = ?,
          registration_period = ?, min_age = ?, fee_info = ?, is_active = ?,
          updated_at = datetime('now')
        WHERE id = 'main'
      `)
      .bind(
        asString(body.academic_year, String(existing.academic_year || "")),
        asString(body.title, String(existing.title || "")),
        typeof body.description === "string" ? body.description : String(existing.description || ""),
        reqJson,
        schedJson,
        asString(body.quota, String(existing.quota || "")),
        asString(body.contact_info, String(existing.contact_info || "")),
        regUrl,
        asString(body.banner_image_url, String(existing.banner_image_url || "")),
        asString(body.registration_period, String(existing.registration_period || "")),
        asString(body.min_age, String(existing.min_age || "")),
        asString(body.fee_info, String(existing.fee_info || "")),
        body.is_active !== undefined ? asBoolInt(body.is_active, 1) : Number(existing.is_active ?? 1)
      )
      .run();
    await logActivity(ctx, auth.user, "update", "PPDB", "main", "Pengaturan PPDB diperbarui");
    return jsonResponse({ ok: true });
  }

  // Navigation Menus CRUD
  if (path === "/api/admin/menus" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const res = await ctx.db
      .prepare("SELECT * FROM navigation_menus ORDER BY location ASC, sort_order ASC, created_at ASC")
      .all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/menus" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "menus.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola menu" }, 403);
    }
    const body = await readJson(request);
    const label = asString(body?.label);
    const targetUrl = asString(body?.url, "#");
    if (!label) return jsonResponse({ error: "Label menu wajib diisi" }, 400);
    if (!isSafeUrl(targetUrl)) return jsonResponse({ error: "URL menu tidak valid" }, 400);
    const id = generateId();
    await ctx.db
      .prepare("INSERT INTO navigation_menus (id, label, url, parent_id, location, sort_order, is_active, open_in_new_tab) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(
        id,
        label,
        targetUrl,
        asString(body?.parent_id) || null,
        asString(body?.location, "header"),
        Number(body?.sort_order) || 0,
        asBoolInt(body?.is_active, 1),
        asBoolInt(body?.open_in_new_tab, 0)
      )
      .run();
    await logActivity(ctx, auth.user, "create", "Menu Navigasi", id, label);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/menus/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "menus.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola menu" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/menus/".length));
    if (method === "DELETE") {
      await ctx.db.prepare("DELETE FROM navigation_menus WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Menu Navigasi", id, id);
      return jsonResponse({ ok: true });
    }
    const body = await readJson(request);
    const label = asString(body?.label);
    const targetUrl = asString(body?.url, "#");
    if (!label) return jsonResponse({ error: "Label menu wajib diisi" }, 400);
    if (!isSafeUrl(targetUrl)) return jsonResponse({ error: "URL menu tidak valid" }, 400);
    await ctx.db
      .prepare("UPDATE navigation_menus SET label = ?, url = ?, parent_id = ?, location = ?, sort_order = ?, is_active = ?, open_in_new_tab = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(
        label,
        targetUrl,
        asString(body?.parent_id) || null,
        asString(body?.location, "header"),
        Number(body?.sort_order) || 0,
        asBoolInt(body?.is_active, 1),
        asBoolInt(body?.open_in_new_tab, 0),
        id
      )
      .run();
    await logActivity(ctx, auth.user, "update", "Menu Navigasi", id, label);
    return jsonResponse({ ok: true });
  }

  // Site & SEO Settings
  if (path === "/api/admin/settings" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const rows = await ctx.db.prepare("SELECT key, value, group_name FROM site_settings").all<{ key: string; value: string; group_name: string }>();
    const settings: Record<string, string> = {};
    for (const r of rows.results) settings[r.key] = r.value;
    return jsonResponse({ settings, rows: rows.results });
  }

  if (path === "/api/admin/settings" && method === "PUT") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    const canSeo = hasPermission(auth.user, "seo.manage");
    const canSettings = hasPermission(auth.user, "settings.manage");
    if (!canSeo && !canSettings) {
      return jsonResponse({ error: "Tidak memiliki izin mengubah pengaturan" }, 403);
    }
    const body = await readJson(request);
    const updates = body?.settings && typeof body.settings === "object" ? (body.settings as Record<string, unknown>) : body;
    if (!updates) return jsonResponse({ error: "Payload pengaturan tidak valid" }, 400);

    for (const [key, val] of Object.entries(updates)) {
      if (key === "group_name") continue;
      const existing = await ctx.db.prepare("SELECT group_name FROM site_settings WHERE key = ?").bind(key).first<{ group_name: string }>();
      const groupName = existing?.group_name || "general";
      if (groupName === "system" && !canSettings) continue;
      await ctx.db
        .prepare("INSERT INTO site_settings (key, value, group_name, updated_at) VALUES (?, ?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')")
        .bind(key, String(val ?? ""), groupName)
        .run();
    }
    await logActivity(ctx, auth.user, "update", "Pengaturan", "site_settings", "Pengaturan website/SEO diperbarui");
    return jsonResponse({ ok: true });
  }

  // Users CRUD (RBAC enforced)
  if (path === "/api/admin/users" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "users.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola pengguna" }, 403);
    }
    const res = await ctx.db
      .prepare(`
        SELECT u.id, u.email, u.full_name, u.avatar_url, u.role_id, u.is_active, u.last_login_at, u.created_at,
               r.slug as role_slug, r.name as role_name
        FROM users u
        JOIN roles r ON r.id = u.role_id
        ORDER BY u.created_at DESC
      `)
      .all();
    return jsonResponse({ items: res.results });
  }

  if (path === "/api/admin/users" && method === "POST") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "users.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin menambah pengguna" }, 403);
    }
    const body = await readJson(request);
    const fullName = asString(body?.full_name);
    const email = asString(body?.email).toLowerCase();
    const password = typeof body?.password === "string" ? body.password : "";
    const roleId = asString(body?.role_id, "role_editor");

    if (fullName.length < 2) return jsonResponse({ error: "Nama lengkap minimal 2 karakter" }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonResponse({ error: "Format email tidak valid" }, 400);
    if (password.length < 8) return jsonResponse({ error: "Password minimal 8 karakter" }, 400);

    const targetRole = await ctx.db.prepare("SELECT id, slug FROM roles WHERE id = ? OR slug = ?").bind(roleId, roleId).first<{ id: string; slug: string }>();
    if (!targetRole) return jsonResponse({ error: "Role tidak ditemukan" }, 400);

    // Only Super Admin can create another Super Admin
    if (targetRole.slug === "super_admin" && auth.user.role_slug !== "super_admin") {
      return jsonResponse({ error: "Hanya Super Admin yang dapat membuat akun Super Admin" }, 403);
    }

    const exists = await ctx.db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (exists) return jsonResponse({ error: "Email sudah terdaftar" }, 409);

    const id = generateId();
    const passHash = await hashPassword(password);
    await ctx.db
      .prepare("INSERT INTO users (id, email, password_hash, full_name, role_id, is_active) VALUES (?, ?, ?, ?, ?, 1)")
      .bind(id, email, passHash, fullName, targetRole.id)
      .run();
    await logActivity(ctx, auth.user, "create", "Pengguna", id, `${fullName} (${targetRole.slug})`);
    return jsonResponse({ id }, 201);
  }

  if (path.startsWith("/api/admin/users/") && (method === "PUT" || method === "DELETE")) {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "users.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin mengelola pengguna" }, 403);
    }
    const id = decodeURIComponent(path.slice("/api/admin/users/".length));
    const targetUser = await ctx.db
      .prepare(`
        SELECT u.id, u.email, u.full_name, u.role_id, u.is_active, r.slug as role_slug
        FROM users u JOIN roles r ON r.id = u.role_id WHERE u.id = ?
      `)
      .bind(id)
      .first<{ id: string; email: string; full_name: string; role_id: string; is_active: number; role_slug: string }>();

    if (!targetUser) return jsonResponse({ error: "Pengguna tidak ditemukan" }, 404);

    // Administrator cannot modify or delete Super Admin
    if (targetUser.role_slug === "super_admin" && auth.user.role_slug !== "super_admin") {
      return jsonResponse({ error: "Administrator tidak dapat mengubah atau menghapus akun Super Admin" }, 403);
    }

    if (method === "DELETE") {
      if (targetUser.id === auth.user.id) {
        return jsonResponse({ error: "Anda tidak dapat menghapus akun Anda sendiri" }, 400);
      }
      await ctx.db.prepare("DELETE FROM users WHERE id = ?").bind(id).run();
      await logActivity(ctx, auth.user, "delete", "Pengguna", id, targetUser.email);
      return jsonResponse({ ok: true });
    }

    const body = await readJson(request);
    const fullName = asString(body?.full_name) || targetUser.full_name;
    const roleInput = asString(body?.role_id) || targetUser.role_id;
    const newRole = await ctx.db.prepare("SELECT id, slug FROM roles WHERE id = ? OR slug = ?").bind(roleInput, roleInput).first<{ id: string; slug: string }>();
    if (!newRole) return jsonResponse({ error: "Role tidak valid" }, 400);
    if (newRole.slug === "super_admin" && auth.user.role_slug !== "super_admin") {
      return jsonResponse({ error: "Hanya Super Admin yang dapat menetapkan role Super Admin" }, 403);
    }

    const isActive = body?.is_active !== undefined ? asBoolInt(body.is_active, 1) : targetUser.is_active;
    if (targetUser.id === auth.user.id && isActive === 0) {
      return jsonResponse({ error: "Anda tidak dapat menonaktifkan akun Anda sendiri" }, 400);
    }

    if (typeof body?.password === "string" && body.password.length > 0) {
      if (body.password.length < 8) return jsonResponse({ error: "Password baru minimal 8 karakter" }, 400);
      const passHash = await hashPassword(body.password);
      await ctx.db
        .prepare("UPDATE users SET full_name = ?, role_id = ?, is_active = ?, password_hash = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(fullName, newRole.id, isActive, passHash, id)
        .run();
    } else {
      await ctx.db
        .prepare("UPDATE users SET full_name = ?, role_id = ?, is_active = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(fullName, newRole.id, isActive, id)
        .run();
    }

    await logActivity(ctx, auth.user, "update", "Pengguna", id, `${fullName} (${newRole.slug})`);
    return jsonResponse({ ok: true });
  }

  // Roles & Permissions Matrix (Super Admin only for edits)
  if (path === "/api/admin/roles" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "users.manage") && !hasPermission(auth.user, "roles.manage")) {
      return jsonResponse({ error: "Tidak memiliki izin melihat role & permission" }, 403);
    }
    const rolesRes = await ctx.db.prepare("SELECT * FROM roles ORDER BY is_system DESC, name ASC").all();
    const permsRes = await ctx.db.prepare("SELECT * FROM permissions ORDER BY module ASC, name ASC").all();
    const rpRes = await ctx.db.prepare("SELECT role_id, permission_id FROM role_permissions").all();
    return jsonResponse({
      roles: rolesRes.results,
      permissions: permsRes.results,
      rolePermissions: rpRes.results,
    });
  }

  if (path.startsWith("/api/admin/roles/") && method === "PUT") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "roles.manage")) {
      return jsonResponse({ error: "Hanya Super Admin yang dapat mengubah izin role" }, 403);
    }
    const roleId = decodeURIComponent(path.slice("/api/admin/roles/".length));
    const roleRow = await ctx.db.prepare("SELECT id, slug, name FROM roles WHERE id = ?").bind(roleId).first<{ id: string; slug: string; name: string }>();
    if (!roleRow) return jsonResponse({ error: "Role tidak ditemukan" }, 404);
    if (roleRow.slug === "super_admin") {
      return jsonResponse({ error: "Hak akses Super Admin selalu penuh dan tidak dapat dikurangi" }, 400);
    }
    const body = await readJson(request);
    const permissionIds = Array.isArray(body?.permission_ids) ? body.permission_ids.filter((x): x is string => typeof x === "string") : [];
    await ctx.db.prepare("DELETE FROM role_permissions WHERE role_id = ?").bind(roleId).run();
    for (const permId of permissionIds) {
      await ctx.db.prepare("INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)").bind(roleId, permId).run();
    }
    await logActivity(ctx, auth.user, "update", "Role & Permission", roleId, roleRow.name);
    return jsonResponse({ ok: true });
  }

  // Activity Logs
  if (path === "/api/admin/activity-logs" && method === "GET") {
    const auth = await requireAdminSession(request, ctx);
    if ("error" in auth) return auth.error;
    if (!hasPermission(auth.user, "dashboard.view")) {
      return jsonResponse({ error: "Tidak memiliki izin melihat log aktivitas" }, 403);
    }
    const res = await ctx.db.prepare("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50").all();
    return jsonResponse({ items: res.results });
  }

  return null;
}
