import {
  buildClearSessionCookie,
  buildSessionCookie,
  createSession,
  getSession,
  jsonResponse,
  logActivity,
  parseCookies,
  SESSION_COOKIE_NAME,
  verifyCsrfAndOrigin,
} from "./auth";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  generateId,
  hashPassword,
  sha256Hex,
  verifyPassword,
} from "./security";
import type { AppContext } from "./types";

async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await request.json();
    return typeof data === "object" && data !== null ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function handleAuthRoutes(
  request: Request,
  url: URL,
  ctx: AppContext
): Promise<Response | null> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (path === "/api/auth/status" && method === "GET") {
    const countRow = await ctx.db.prepare("SELECT COUNT(*) as cnt FROM users").first<{ cnt: number }>();
    return jsonResponse({ needsSetup: (countRow?.cnt ?? 0) === 0 });
  }

  // First-run Super Admin atomic bootstrap (locks permanently once any user exists)
  if (path === "/api/auth/setup" && method === "POST") {
    const countRow = await ctx.db.prepare("SELECT COUNT(*) as cnt FROM users").first<{ cnt: number }>();
    if ((countRow?.cnt ?? 0) > 0) {
      return jsonResponse({ error: "Setup awal sudah selesai. Silakan login." }, 403);
    }

    const body = await readJsonBody(request);
    const fullName = typeof body?.full_name === "string" ? body.full_name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (fullName.length < 2 || fullName.length > 100) {
      return jsonResponse({ error: "Nama lengkap minimal 2 karakter" }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: "Format email tidak valid" }, 400);
    }
    if (password.length < 8) {
      return jsonResponse({ error: "Password minimal 8 karakter" }, 400);
    }

    const userId = generateId();
    const passHash = await hashPassword(password);
    await ctx.db
      .prepare(
        "INSERT INTO users (id, email, password_hash, full_name, role_id, is_active, last_login_at) VALUES (?, ?, ?, ?, 'role_super_admin', 1, datetime('now'))"
      )
      .bind(userId, email, passHash, fullName)
      .run();

    const session = await createSession(ctx, userId, request.headers.get("user-agent"));
    const authSess = await getSession(
      new Request(request.url, {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${encodeURIComponent(session.rawToken)}` },
      }),
      ctx
    );

    await logActivity(ctx, { id: userId, full_name: fullName }, "setup", "Auth", userId, email, "Super Admin pertama berhasil dibuat");

    return jsonResponse(
      { user: authSess?.user, csrfToken: session.csrfToken },
      201,
      { "Set-Cookie": buildSessionCookie(session.rawToken, request) }
    );
  }

  if (path === "/api/auth/login" && method === "POST") {
    const body = await readJsonBody(request);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return jsonResponse({ error: "Email dan password wajib diisi" }, 400);
    }

    const rateKey = `${ctx.clientIp}:${email}`;
    const rate = checkLoginRateLimit(rateKey, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return jsonResponse(
        { error: `Terlalu banyak percobaan login. Coba lagi dalam ${rate.retryAfterSec} detik.` },
        429,
        { "Retry-After": String(rate.retryAfterSec) }
      );
    }

    const userRow = await ctx.db
      .prepare(
        "SELECT id, email, password_hash, full_name, is_active FROM users WHERE email = ? LIMIT 1"
      )
      .bind(email)
      .first<{ id: string; email: string; password_hash: string; full_name: string; is_active: number }>();

    if (!userRow) {
      return jsonResponse({ error: "Email atau password salah" }, 401);
    }

    if (userRow.is_active !== 1) {
      return jsonResponse({ error: "Akun Anda dinonaktifkan. Hubungi Super Admin." }, 403);
    }

    const valid = await verifyPassword(password, userRow.password_hash);
    if (!valid) {
      return jsonResponse({ error: "Email atau password salah" }, 401);
    }

    clearLoginRateLimit(rateKey);
    await ctx.db.prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?").bind(userRow.id).run();

    const session = await createSession(ctx, userRow.id, request.headers.get("user-agent"));
    const authSess = await getSession(
      new Request(request.url, {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${encodeURIComponent(session.rawToken)}` },
      }),
      ctx
    );

    await logActivity(ctx, { id: userRow.id, full_name: userRow.full_name }, "login", "Auth", userRow.id, userRow.email);

    return jsonResponse(
      { user: authSess?.user, csrfToken: session.csrfToken },
      200,
      { "Set-Cookie": buildSessionCookie(session.rawToken, request) }
    );
  }

  if (path === "/api/auth/me" && method === "GET") {
    const sess = await getSession(request, ctx);
    if (!sess) {
      return jsonResponse({ user: null, csrfToken: null }, 200);
    }
    return jsonResponse({ user: sess.user, csrfToken: sess.csrfToken }, 200);
  }

  if (path === "/api/auth/logout" && method === "POST") {
    const sess = await getSession(request, ctx);
    if (sess && !verifyCsrfAndOrigin(request, sess.csrfToken)) {
      return jsonResponse({ error: "CSRF token tidak valid" }, 403);
    }
    const cookies = parseCookies(request.headers.get("cookie"));
    const rawToken = cookies[SESSION_COOKIE_NAME];
    if (rawToken) {
      const tokenHash = await sha256Hex(rawToken);
      await ctx.db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    }
    if (sess) {
      await logActivity(ctx, sess.user, "logout", "Auth", sess.user.id, sess.user.email);
    }
    return jsonResponse(
      { ok: true },
      200,
      { "Set-Cookie": buildClearSessionCookie(request) }
    );
  }

  return null;
}
