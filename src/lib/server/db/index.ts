import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { env } from '$env/dynamic/private';
import { dev } from '$app/environment';
// import { DATABASE_URL } from '$app/env/private';

const client = postgres(env.DATABASE_URL!, {
  ssl: dev ? false : { rejectUnauthorized: false }
});

// export const db = drizzle(client, { schema, logger: true });
export const db = drizzle(client, { schema });
