import "dotenv/config";
import { resolve } from "node:path";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: "file:" + resolve(env("DATABASE_URL").slice(5)).replaceAll("\\", "/") },
});
