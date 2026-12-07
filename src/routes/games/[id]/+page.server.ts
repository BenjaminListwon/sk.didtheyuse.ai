import type { PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { vg_info, vg_disclosure } from '#lib/server/db/schema.ts';


export const load = (async ({params}) => {

	const videoGame = await db
		.select()
		.from(vg_info)
        .where(eq(vg_info.id, params.id))
		.leftJoin(vg_disclosure, eq(vg_info.id, vg_disclosure.game_id))
		.orderBy(desc(vg_disclosure.date_checked));

    return {
        videoGame: videoGame[0]
    };
}) satisfies PageServerLoad;