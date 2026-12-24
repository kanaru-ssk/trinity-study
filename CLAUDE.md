# CLAUDE.md

構成と設計方針は [README.md](README.md) を参照。

- 確認は `npm run check` と `npm test`。どちらも `.cloudflare/types`（`Env` 型）を再生成するので、バインディングの型は手で書かない。
- 動作は `npm run dev` ではなく、Hono CLI（`npx hono request`）で確認する。
- 本番のページは、ビルド時に SSG した静的ファイルで配信する（`vite.config.ts`）。
- `deploy` は本番に触れるので、頼まれない限り実行しない。
- `cf` CLI を使う。wrangler の設定ファイルは追加しない。
- コメントには、コードから読み取れない理由や制約だけを書く。
