import { HTTPException } from "hono/http-exception";
import { defineMiddleware } from "../factory.ts";

/** 開発環境など、IP が分からないときは制限しない。 */
export const rateLimitMiddleware = defineMiddleware(async (c, next) => {
  const ip = c.req.header("CF-Connecting-IP");
  if (ip) {
    const { success } = await c.env.RATE_LIMITER.limit({ key: ip });
    if (!success) {
      throw new HTTPException(429);
    }
  }
  await next();
});
