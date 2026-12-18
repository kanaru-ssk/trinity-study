import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
      main: "./app/index.ts",
      remoteBindings: false,
    }),
  ],
  test: { css: true },
});
