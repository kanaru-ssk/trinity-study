import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "trinity-study",
    entrypoint,
    compatibilityDate: "2026-12-10",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "trinity-study.kanaru.jp",
      // Preview は pr-<number>.preview.trinity-study.kanaru.jp で公開する。
      { hostname: "preview.trinity-study.kanaru.jp", production: false, previews: true },
    ],
    workersDev: false,
    previewUrls: false,
    env: {
      // namespace は、同じアカウントのほかの Worker と重複させない。period は 10 か 60 のみ。
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1003",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      enabled: true,
    },
  },
});
