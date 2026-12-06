import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@/generated/prisma/client";

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required");
  return new PrismaClient({ adapter: new PrismaLibSql({ url }) });
}

const shared = globalThis as typeof globalThis & { prisma?: PrismaClient };
export const prisma = shared.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") shared.prisma = prisma;
