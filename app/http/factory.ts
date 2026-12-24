import { createFactory } from "hono/factory";

export type AppEnv = { Bindings: Env };

export const { defineHandler, defineMiddleware } = createFactory<AppEnv>();
