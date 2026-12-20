import { handleAdminContentRoutes } from "./apiAdminContent";
import { handleAdminSchoolRoutes } from "./apiAdminSchool";
import { handleAuthRoutes } from "./apiAuth";
import { handlePublicRoutes } from "./apiPublic";
import { jsonResponse } from "./auth";
import { ensureSeeded } from "./seed";
import type { AppContext } from "./types";

let seededPromise: Promise<void> | null = null;

export async function handleCmsRequest(request: Request, ctx: AppContext): Promise<Response | null> {
  if (!seededPromise) {
    seededPromise = ensureSeeded(ctx.db, ctx.env).catch((err) => {
      seededPromise = null;
      throw err;
    });
  }
  await seededPromise;

  const url = new URL(request.url);

  try {
    const publicRes = await handlePublicRoutes(request, url, ctx);
    if (publicRes) return publicRes;

    const authRes = await handleAuthRoutes(request, url, ctx);
    if (authRes) return authRes;

    const adminContentRes = await handleAdminContentRoutes(request, url, ctx);
    if (adminContentRes) return adminContentRes;

    const adminSchoolRes = await handleAdminSchoolRoutes(request, url, ctx);
    if (adminSchoolRes) return adminSchoolRes;

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ error: "Endpoint tidak ditemukan" }, 404);
    }
  } catch (err) {
    console.error("CMS API Error:", err);
    return jsonResponse({ error: "Terjadi kesalahan pada server" }, 500);
  }

  return null;
}
