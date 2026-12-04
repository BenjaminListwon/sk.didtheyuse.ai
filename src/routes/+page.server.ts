import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';


export const load = (async () => {

	const allGameCount = await db.$count(game);
	const aiGameCount = await db.$count(game_disclosure, eq(game_disclosure.disclosed, true));


    return {
        allGameCount,
        aiGameCount
    };
}) satisfies PageServerLoad;