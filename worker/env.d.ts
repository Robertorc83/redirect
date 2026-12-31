import type * as worker from "./index";

declare global {
  namespace Cloudflare {
    interface GlobalProps {
      mainModule: typeof worker;
    }
    /** Matches wrangler.jsonc, plus the SESSION_SECRET secret. */
    interface Env {
      APP: DurableObjectNamespace<worker.App>;
      DB: D1Database;
      PHOTOS: R2Bucket;
      SESSION_SECRET: string;
    }
  }
  type Env = Cloudflare.Env;
}
