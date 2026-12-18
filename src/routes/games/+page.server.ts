import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { vg_game, vg_platform_info } from '#lib/server/db/schema.ts';

export const load = (async () => {
	
	// const allVideoGames = await db
	// 	.select()
	// 	.from(vg_info)
	// 	.leftJoin(vg_disclosure, eq(vg_info.id, vg_disclosure.game_id))
	// 	.orderBy(desc(vg_disclosure.date_checked));


    const allVideoGames = await db.select({
            vg_game: vg_game,
            vg_platform_info: vg_platform_info
        })
        .from(vg_game)
        .innerJoin(vg_platform_info, eq(vg_game.id, vg_platform_info.game_id))
		.orderBy(desc(vg_game.date_updated));


	return {
		videoGames: allVideoGames
	};
}) satisfies PageServerLoad;

