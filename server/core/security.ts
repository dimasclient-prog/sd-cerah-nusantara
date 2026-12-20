const PBKDF2_ITERATIONS = 100_000;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function randomToken(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return bytesToHex(new Uint8Array(digest));
}

export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(derived))}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2_sha256") return false;
  const iterations = parseInt(parts[1], 10);
  if (!Number.isFinite(iterations) || iterations < 10_000) return false;
  const salt = hexToBytes(parts[2]);
  const expected = hexToBytes(parts[3]);
  if (salt.length === 0 || expected.length === 0) return false;

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt as unknown as BufferSource,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    expected.length * 8
  );
  return constantTimeEqual(new Uint8Array(derived), expected);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "item";
}

export function isSafeUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return ["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function sanitizeHtml(input: string): string {
  if (!input) return "";
  let cleaned = input
    // Remove dangerous tags and their contents
    .replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link|base)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link|base)[^>]*\/?>/gi, "")
    // Strip inline event handlers like onclick=, onerror=
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Strip javascript:, vbscript:, data: in href/src
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data):[\s\S]*?\2/gi, '$1="#"')
    .replace(/(href|src)\s*=\s*(?:javascript|vbscript|data):[^\s>]*/gi, '$1="#"');

  // Remove disallowed tags while keeping safe editorial formatting tags
  const allowedTags = new Set([
    "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u",
    "ul", "ol", "li", "blockquote", "a", "img", "div", "span", "hr",
  ]);
  cleaned = cleaned.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (full, tagName: string, attrs: string) => {
    const lower = tagName.toLowerCase();
    if (!allowedTags.has(lower)) {
      return "";
    }
    if (full.startsWith("</")) {
      return `</${lower}>`;
    }
    const safeAttrs: string[] = [];
    if (lower === "a") {
      const hrefMatch = attrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const href = hrefMatch ? (hrefMatch[1] ?? hrefMatch[2] ?? "#") : "#";
      if (isSafeUrl(href)) {
        safeAttrs.push(`href="${href.replace(/"/g, "&quot;")}"`);
      } else {
        safeAttrs.push('href="#"');
      }
      if (/target\s*=\s*(?:"_blank"|'_blank')/i.test(attrs)) {
        safeAttrs.push('target="_blank" rel="noopener noreferrer"');
      }
    } else if (lower === "img") {
      const srcMatch = attrs.match(/src\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const altMatch = attrs.match(/alt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      const src = srcMatch ? (srcMatch[1] ?? srcMatch[2] ?? "") : "";
      const alt = altMatch ? (altMatch[1] ?? altMatch[2] ?? "") : "";
      if (src && isSafeUrl(src)) {
        safeAttrs.push(`src="${src.replace(/"/g, "&quot;")}"`);
        safeAttrs.push(`alt="${alt.replace(/"/g, "&quot;")}"`);
        safeAttrs.push('loading="lazy"');
      } else {
        return "";
      }
    } else {
      const alignMatch = attrs.match(/style\s*=\s*(?:"[^"]*text-align\s*:\s*(left|center|right|justify)[^"]*"|'[^']*text-align\s*:\s*(left|center|right|justify)[^']*')/i);
      const align = alignMatch ? (alignMatch[1] ?? alignMatch[2]) : null;
      if (align) {
        safeAttrs.push(`style="text-align: ${align}"`);
      }
    }
    return `<${lower}${safeAttrs.length ? " " + safeAttrs.join(" ") : ""}>`;
  });

  return cleaned;
}

// Simple sliding-window in-memory rate limiter for login attempts
const loginAttempts = new Map<string, number[]>();

export function checkLoginRateLimit(key: string, maxAttempts = 10, windowMs = 15 * 60 * 1000): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (loginAttempts.get(key) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxAttempts) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    loginAttempts.set(key, recent);
    return { allowed: false, retryAfterSec };
  }
  recent.push(now);
  loginAttempts.set(key, recent);
  return { allowed: true, retryAfterSec: 0 };
}

export function clearLoginRateLimit(key: string): void {
  loginAttempts.delete(key);
}
