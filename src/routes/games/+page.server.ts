import type { PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { game } from '#lib/server/db/schema.ts';

export const load = (async () => {
	// Option A: SQL-like select API (supports filtering, joins, etc.)
	const allGames = await db
		.select()
		.from(game);
		// .where(eq(todos.completed, false));

	// Option B: Relational query API (requires passing schema to drizzle())
	// const allTodos = await db.query.todos.findMany({
	// 	where: eq(todos.completed, false)
	// });

	return {
		games: allGames
	};
}) satisfies PageServerLoad;

