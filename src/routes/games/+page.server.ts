import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';

export const load = (async () => {
	// Option A: SQL-like select API (supports filtering, joins, etc.)
	const allGames = await db
		.select()
		.from(game)
		.leftJoin(game_disclosure, eq(game.id, game_disclosure.game_id))
		.orderBy(desc(game_disclosure.date_checked));
		// .where(eq(todos.completed, false));

	// Option B: Relational query API (requires passing schema to drizzle())
	// const allTodos = await db.query.todos.findMany({
	// 	where: eq(todos.completed, false)
	// });

	// console.log(allGames);

	return {
		games: allGames
	};
}) satisfies PageServerLoad;

