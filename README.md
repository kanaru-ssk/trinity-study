# 日本版トリニティ・スタディ

## プロジェクト概要

MSCI ACWI を日本円建てで取崩すシミュレーションを掲載するサイト「日本版トリニティスタディ」のソースコード。

毎月最新データを自動的に取得し、シミュレーション結果を更新する。

![png](./public/screenshot.png)

[シミュレーション結果はこちら](https://trinity-study.kanaru.jp)

## 公開 URL

[trinity-study.kanaru.jp](https://trinity-study.kanaru.jp)

## application

```
app/
├── index.ts              # Worker entry point
├── http/
│   ├── app.ts            # all routes and middlewares
│   ├── factory.ts        # Env type and handler / middleware factories
│   ├── handlers/         # one endpoint per file; pages go in page/
│   ├── middleware/
│   └── views/
│       ├── layout.tsx
│       ├── global.css    # design tokens, element styles and @imports of all CSS
│       ├── components/
│       └── pages/
├── client/               # browser scripts
├── data/chart.csv
├── lib/
└── schemas/              # zod schemas
```

## development

Node.js v26.x

```sh
npm install
npm run dev
npm run check
npm run fix
npm test
npm run build
npm run update   # チャートデータを最新に更新
```

## データ

チャートデータは `app/data/chart.csv` に保存しています。GitHub Actions（`.github/workflows/update-chart.yaml`）が毎月 `npm run update` で最新データを追記した PR を作り、CI が通ると自動でマージ・デプロイされます。PR の作成には GitHub App を使います（`GITHUB_TOKEN` で作った PR では CI が自動で動かないため）。App に Contents と Pull requests の Read and write 権限を付けてこのリポジトリにインストールし、Variables に `APP_CLIENT_ID`、Secrets に `APP_PRIVATE_KEY` を設定してください。

ACWI のチャートデータ : [End of day index data search](https://www.msci.com/end-of-day-data-search)

ドル円為替データ : [Frankfurter](https://frankfurter.dev/)

## デプロイ

`main` への push で `.github/workflows/deploy.yaml` が Cloudflare Workers にデプロイします。Pull Request を開く・更新すると `pr-<number>.preview.trinity-study.kanaru.jp` に Preview がデプロイされ、閉じる・マージすると Preview は削除されます。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を設定してください。
