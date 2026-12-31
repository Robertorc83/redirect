import { bindings, defineConfig, defineWorker } from "cf/config";

import { accountId, databaseId } from "./cloudflare.resources.ts";

export default defineConfig({
  accountId,
  worker: defineWorker({
    name: "redirect",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-31",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ id: databaseId, name: "redirect" }),
      IMAGES: bindings.images(),
      PHOTOS: bindings.r2({ name: "redirect-photos" }),
      SESSION_SECRET: bindings.secret(),
    },
  }),
});
