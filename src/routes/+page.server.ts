import type { PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { vg_info, vg_disclosure } from '#lib/server/db/schema.ts';


export const load = (async () => {

	const allGameCount = await db.$count(vg_info);
	const aiGameCount = await db.$count(vg_disclosure, eq(vg_disclosure.disclosed, true));


    return {
        allGameCount,
        aiGameCount
    };
}) satisfies PageServerLoad;