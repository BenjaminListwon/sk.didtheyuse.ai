import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';


export const load = (async ({params}) => {

	const gameInfo = await db
		.select()
		.from(game)
        .where(eq(game.id, params.id))
		.leftJoin(game_disclosure, eq(game.id, game_disclosure.game_id))
		.orderBy(desc(game_disclosure.date_checked));

    return {
        gameInfo: gameInfo[0]
    };
}) satisfies PageServerLoad;