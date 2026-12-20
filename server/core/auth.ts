import { generateId, randomToken, sha256Hex } from "./security";
import type { AppContext, AuthUser, RoleSlug } from "./types";

export const SESSION_COOKIE_NAME = "cms_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

export interface AuthenticatedSession {
  user: AuthUser;
  csrfToken: string;
  sessionId: string;
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

export function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.toLowerCase().includes("https");
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function buildSessionCookie(token: string, request: Request, maxAgeSeconds = SESSION_TTL_SECONDS): string {
  const secure = isHttpsRequest(request);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (secure) {
    parts.push("Secure", "SameSite=None", "Partitioned");
  } else {
    parts.push("SameSite=Lax");
  }
  return parts.join("; ");
}

export function buildClearSessionCookie(request: Request): string {
  return buildSessionCookie("", request, 0);
}

export function verifyCsrfAndOrigin(request: Request, expectedCsrfToken: string): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  // Verify Origin matches Host/X-Forwarded-Host when Origin is provided
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      const expectedHost = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim().toLowerCase();
      if (expectedHost && originHost !== expectedHost) {
        return false;
      }
    } catch {
      return false;
    }
  }

  const headerToken = request.headers.get("x-csrf-token");
  if (!headerToken || headerToken !== expectedCsrfToken) {
    return false;
  }

  return true;
}

export async function createSession(
  ctx: AppContext,
  userId: string,
  userAgent: string | null
): Promise<{ rawToken: string; csrfToken: string; sessionId: string }> {
  const rawToken = randomToken(32);
  const tokenHash = await sha256Hex(rawToken);
  const csrfToken = randomToken(24);
  const sessionId = generateId();
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

  await ctx.db
    .prepare(
      "INSERT INTO sessions (id, user_id, token_hash, csrf_token, ip_address, user_agent, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    .bind(sessionId, userId, tokenHash, csrfToken, ctx.clientIp, userAgent || "", expiresAt)
    .run();

  return { rawToken, csrfToken, sessionId };
}

export async function getSession(request: Request, ctx: AppContext): Promise<AuthenticatedSession | null> {
  const cookies = parseCookies(request.headers.get("cookie"));
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken) return null;

  const tokenHash = await sha256Hex(rawToken);
  const row = await ctx.db
    .prepare(`
      SELECT s.id as session_id, s.csrf_token, s.expires_at,
             u.id as user_id, u.email, u.full_name, u.avatar_url, u.role_id, u.is_active,
             r.slug as role_slug, r.name as role_name
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      JOIN roles r ON r.id = u.role_id
      WHERE s.token_hash = ?
      LIMIT 1
    `)
    .bind(tokenHash)
    .first<{
      session_id: string;
      csrf_token: string;
      expires_at: string;
      user_id: string;
      email: string;
      full_name: string;
      avatar_url: string | null;
      role_id: string;
      is_active: number;
      role_slug: RoleSlug;
      role_name: string;
    }>();

  if (!row) return null;

  if (new Date(row.expires_at).getTime() <= Date.now() || row.is_active !== 1) {
    await ctx.db.prepare("DELETE FROM sessions WHERE id = ?").bind(row.session_id).run();
    return null;
  }

  const permsRes = await ctx.db
    .prepare(`
      SELECT p.slug
      FROM role_permissions rp
      JOIN permissions p ON p.id = rp.permission_id
      WHERE rp.role_id = ?
    `)
    .bind(row.role_id)
    .all<{ slug: string }>();

  return {
    sessionId: row.session_id,
    csrfToken: row.csrf_token,
    user: {
      id: row.user_id,
      email: row.email,
      full_name: row.full_name,
      avatar_url: row.avatar_url,
      role_id: row.role_id,
      role_slug: row.role_slug,
      role_name: row.role_name,
      is_active: row.is_active,
      permissions: permsRes.results.map((p) => p.slug),
    },
  };
}

export function hasPermission(user: AuthUser, permission: string): boolean {
  if (user.role_slug === "super_admin") return true;
  return user.permissions.includes(permission);
}

export async function logActivity(
  ctx: AppContext,
  user: { id?: string | null; full_name?: string | null } | null,
  action: string,
  module: string,
  targetId: string | null,
  targetTitle: string | null,
  details?: string
): Promise<void> {
  try {
    await ctx.db
      .prepare(
        "INSERT INTO activity_logs (id, user_id, user_name, action, module, target_id, target_title, details, ip_address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        generateId(),
        user?.id ?? null,
        user?.full_name ?? "Sistem",
        action,
        module,
        targetId,
        targetTitle,
        details ?? null,
        ctx.clientIp
      )
      .run();
  } catch (err) {
    console.error("Failed to record activity log:", err);
  }
}

export function jsonResponse(data: unknown, status = 200, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}
