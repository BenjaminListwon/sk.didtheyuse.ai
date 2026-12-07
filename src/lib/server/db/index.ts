import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { DATABASE_URL } from '$app/env/private';
import { dev } from '$app/env';

const client = postgres(DATABASE_URL!, {
  ssl: dev ? false : { rejectUnauthorized: false }
});

// export const db = drizzle(client, { schema, logger: true });
export const db = drizzle(client, { schema });
