import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { Script } from "vite-ssr-components/hono";
import { ADSENSE_ACCOUNT, BASE_URL, GTM_ID } from "../../lib/constants.ts";
import globalHref from "./global.css?url";

const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

type Props = {
  title: string;
  description: string;
  noindex?: boolean;
  /** チャートのツールチップを動かすスクリプトを読み込む */
  script?: boolean;
  children: Child;
};

export function Layout({ title, description, noindex, script, children }: Props) {
  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={BASE_URL} />
          <meta property="og:image" content={`${BASE_URL}/ogp.png`} />
          <meta name="google-adsense-account" content={ADSENSE_ACCOUNT} />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="icon" type="image/x-icon" href="/favicon.ico" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap"
          />
          <link rel="stylesheet" href={globalHref} />
          {script && <Script src="/app/client/acwi-chart.ts" />}
          <script>{raw(gtmScript)}</script>
        </head>
        <body>
          <noscript>
            <iframe
              title="Google Tag Manager"
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
          {children}
          <footer class="footer">
            <p>
              &copy;
              <a href="https://kanaru.jp" target="_blank" rel="noreferrer">
                Kanaru
              </a>
            </p>
          </footer>
        </body>
      </html>
    </>
  );
}
