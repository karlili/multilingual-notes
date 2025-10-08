import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: {
    url:
      process.env.DATABASE_URL ||
      "postgresql://postgres:passw0rd@localhost:5432/postgres",
  },
  migrations: {
    table: "db-migrations-table",
    schema: "public",
  },
});
