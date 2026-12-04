import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { env } from '$env/dynamic/private';
// import { DATABASE_URL } from '$app/env/private';

const dbUrl = env.DATABASE_URL;

if (!dbUrl) throw new Error('DATABASE_URL is not set');

const client = postgres(dbUrl);

// export const db = drizzle(client, { schema, logger: true });
export const db = drizzle(client, { schema });
