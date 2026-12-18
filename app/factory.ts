import { createFactory } from "hono/factory";

export const { defineHandler } = createFactory<AppEnv>();

export type AppEnv = { Bindings: Env };
