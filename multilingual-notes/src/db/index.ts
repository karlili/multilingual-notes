import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres:passw0rd@localhost:5432/postgres";

const queryClient = postgres(databaseUrl!);
const db = drizzle({ client: queryClient, schema });

export default db;
