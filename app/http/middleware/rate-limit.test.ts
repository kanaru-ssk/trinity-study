import { env } from "cloudflare:workers";
import { describe, expect, test } from "vite-plus/test";
import app from "../app.ts";

const IP = "192.0.2.1";

const request = async (success: boolean, headers: Record<string, string>) => {
  const keys: string[] = [];
  const RATE_LIMITER: RateLimit = {
    limit: async ({ key }) => {
      keys.push(key);
      return { success };
    },
  };
  const res = await app.request("/", { headers }, { ...env, RATE_LIMITER });
  return { res, keys };
};

describe("レート制限", () => {
  test("上限以内なら、IP をキーにして通す", async () => {
    const { res, keys } = await request(true, { "CF-Connecting-IP": IP });

    expect(res.status).toBe(200);
    expect(keys).toEqual([IP]);
  });

  test("上限を超えたら 429 を返す", async () => {
    const { res } = await request(false, { "CF-Connecting-IP": IP });

    expect(res.status).toBe(429);
  });

  test("IP が分からなければ制限しない", async () => {
    const { res, keys } = await request(false, {});

    expect(res.status).toBe(200);
    expect(keys).toEqual([]);
  });
});
