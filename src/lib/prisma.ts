import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { attachDatabasePool } from "@vercel/functions";
import { PrismaClient } from "@/generated/prisma/client";

// Reuse one Pool and PrismaClient across warm serverless invocations and dev
// hot reloads so Fluid Compute instances don't exhaust Postgres connections.
const globalForPrisma = globalThis as unknown as {
  pgPool?: Pool;
  prisma?: PrismaClient;
};

function createPrismaClient() {
  const connectionString =
    process.env.DATABASE_URL_POOLED ??
    process.env.POSTGRES_URL ??
    process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "Database connection string is missing. Set DATABASE_URL_POOLED or DATABASE_URL.",
    );
  }

  const pool =
    globalForPrisma.pgPool ??
    new Pool({
      connectionString,
    });

  if (!globalForPrisma.pgPool) {
    attachDatabasePool(pool);
    globalForPrisma.pgPool = pool;
  }

  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
