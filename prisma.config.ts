import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // process.env allows `prisma generate` in CI without a live database URL
    url: process.env.DATABASE_URL ?? "",
  },
});
