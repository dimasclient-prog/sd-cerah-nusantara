import { handleCmsRequest } from "../server/core/router";
import type { AppContext, AppEnv, DbAdapter, MediaStorageAdapter } from "../server/core/types";

interface R2ObjectBodyLike {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
}

interface R2BucketLike {
  put(key: string, value: Uint8Array | ArrayBuffer, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
  delete(key: string): Promise<void>;
}

interface AssetsBindingLike {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv extends AppEnv {
  DB: DbAdapter;
  MEDIA_BUCKET: R2BucketLike;
  ASSETS?: AssetsBindingLike;
}

function createR2Adapter(bucket: R2BucketLike): MediaStorageAdapter {
  return {
    async put(key, data, contentType) {
      await bucket.put(key, data, { httpMetadata: { contentType } });
    },
    async get(key) {
      const obj = await bucket.get(key);
      if (!obj) return null;
      const buf = await obj.arrayBuffer();
      return {
        body: new Uint8Array(buf),
        contentType: obj.httpMetadata?.contentType || "application/octet-stream",
      };
    },
    async delete(key) {
      await bucket.delete(key);
    },
  };
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const clientIp =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const ctx: AppContext = {
      db: env.DB,
      storage: createR2Adapter(env.MEDIA_BUCKET),
      env,
      clientIp,
    };

    const apiResponse = await handleCmsRequest(request, ctx);
    if (apiResponse) return apiResponse;

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
