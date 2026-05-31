import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/techfixpro';

// In development, we use global variables to prevent hot reloading from opening
// new database connections on every save.
let client: ReturnType<typeof postgres>;
let db: ReturnType<typeof drizzle<typeof schema>>;

if (process.env.NODE_ENV === 'production') {
  client = postgres(connectionString);
  db = drizzle(client, { schema });
} else {
  const globalWithDb = global as typeof globalThis & {
    __db?: typeof db;
  };
  if (!globalWithDb.__db) {
    client = postgres(connectionString);
    globalWithDb.__db = drizzle(client, { schema });
  }
  db = globalWithDb.__db;
}

export { db };
