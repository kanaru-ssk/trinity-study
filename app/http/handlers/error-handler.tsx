import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../factory.ts";
import { ErrorPage } from "../views/pages/error.tsx";

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof HTTPException && err.status === 404) {
    return c.html(<ErrorPage title="404 Not Found" />, 404);
  }
  if (err instanceof HTTPException) {
    return c.html(<ErrorPage title={String(err.status)} />, err.status);
  }
  console.error(err);
  return c.html(<ErrorPage title="500 Internal Server Error" />, 500);
};
