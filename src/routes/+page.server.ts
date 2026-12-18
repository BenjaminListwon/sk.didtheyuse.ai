import type { PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { vg_game, vg_platform_info } from '#lib/server/db/schema.ts';

export const load = (async () => {
	const allGameCount = await db.$count(vg_game);
	const aiGameCount = await db.$count(vg_game, eq(vg_game.has_disclosure, true));

    return {
        allGameCount,
        aiGameCount
    };
}) satisfies PageServerLoad;