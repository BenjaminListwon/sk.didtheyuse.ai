import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { vg_info, vg_disclosure } from '#lib/server/db/schema.ts';

export const load = (async () => {
	
	const allVideoGames = await db
		.select()
		.from(vg_info)
		.leftJoin(vg_disclosure, eq(vg_info.id, vg_disclosure.game_id))
		.orderBy(desc(vg_disclosure.date_checked));

	return {
		videoGames: allVideoGames
	};
}) satisfies PageServerLoad;

