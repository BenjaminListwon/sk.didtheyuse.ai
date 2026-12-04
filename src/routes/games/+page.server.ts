import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';

export const load = (async () => {
	
	const allGames = await db
		.select()
		.from(game)
		.leftJoin(game_disclosure, eq(game.id, game_disclosure.game_id))
		.orderBy(desc(game_disclosure.date_checked));

	return {
		games: allGames
	};
}) satisfies PageServerLoad;

