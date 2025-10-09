import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

const queryClient = postgres(databaseUrl!);
const db = drizzle({ client: queryClient, schema });

export default db;
