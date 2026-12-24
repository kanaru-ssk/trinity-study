import { env } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";
import app from "./app.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("app", () => {
  it("トップページにシミュレーション結果を表示する", async () => {
    const res = await request("/");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("シミュレーション結果");
  });

  it("sitemap.xml を返す", async () => {
    const res = await request("/sitemap.xml");
    expect(res.headers.get("Content-Type")).toContain("application/xml");
  });

  it("存在しないページは 404 のエラーページ", async () => {
    const res = await request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("404 Not Found");
  });
});
