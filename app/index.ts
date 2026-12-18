import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { errorHandler } from "./handlers/errors.tsx";
import { homeHandler } from "./handlers/home.tsx";
import { sitemapHandler } from "./handlers/sitemap.ts";

const app = new Hono<AppEnv>();

// Google Tag Manager・AdSense の外部スクリプトを読み込むため、CSP は付けない
app.use(secureHeaders());
app.use(csrf());
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);
app.get("/sitemap.xml", sitemapHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
