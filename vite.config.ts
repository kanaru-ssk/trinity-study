import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import type { Hono } from "hono";
import { toSSG } from "hono/ssg";
import { defineConfig, type Plugin } from "vite-plus";
import ssrPlugin from "vite-ssr-components/plugin";

// ビルドした Worker のアプリを Node で実行して SSG する
const ssg = (): Plugin => ({
  name: "ssg",
  apply: "build",
  buildApp: {
    // 全環境のビルド後に実行する
    order: "post",
    async handler({ environments: { client, ssr }, config }) {
      if (!client || !ssr) throw new Error("ssg: client / ssr environment not found");
      const bundle = pathToFileURL(`${ssr.config.build.outDir}/index.js`);
      const { default: app }: { default: Hono } = await import(bundle.href);

      const dir = client.config.build.outDir;
      const result = await toSSG(app, fs, { dir });
      if (!result.success) throw result.error;
      for (const file of result.files) config.logger.info(`ssg: ${file}`);

      // 静的アセットは Worker を通らないので、Worker が付けるヘッダーを _headers で付ける
      const headers = [...(await app.request("/")).headers].filter(
        ([name]) => name !== "content-type",
      );
      await fs.appendFile(
        `${dir}/_headers`,
        `/*\n${headers.map(([n, v]) => `  ${n}: ${v}\n`).join("")}`,
      );
    },
  },
});

export default defineConfig({
  // ssrPlugin は <Script> で読み込むクライアントのスクリプトをビルドする
  plugins: [cloudflare(), ssrPlugin(), ssg()],
  build: {
    minify: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
