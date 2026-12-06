import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';
import { dev } from '$app/environment';

export const load = (async ({params}) => {
	if (!dev) {
		redirect(307, '/games');
	}
}) satisfies PageServerLoad;


export const actions = {
	default: async ({ request }) => {
		if (!dev) {
			redirect(307, '/games');
		}

		const formData = await request.formData();

		const title = formData.get('title');
        const key_image_url = formData.get('key_image_url');
        
        const date_checked = new Date();
        const url = formData.get('url');
        const url_type = formData.get('url_type');
        const disclosed = formData.get('disclosed');
        const disclosure_text = formData.get('disclosure_text');
        const notes = formData.get('notes');
        
		// TODO: EXAMPLE OF SIMPLE VALIDATION

		// if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim()) {
		// 	return fail(400, {
		// 		error: 'Name and email are required.',
		// 		name: typeof name === 'string' ? name : '',
		// 		email: typeof email === 'string' ? email : ''
		// 	});
		// }


		try {
			// .returning() is supported in SQLite and PostgreSQL
			const [newGame] = await db
				.insert(game)
				.values({ title, key_image_url })
				.returning();

            const newGameId = newGame.id;

            const [newGameDisclosure] = await db
				.insert(game_disclosure)
				.values({ game_id: newGameId, date_checked, url, url_type, disclosed, disclosure_text, notes })
				.returning();

			return { success: true, game: newGame, gameDisclosure: newGameDisclosure };
		} catch (err) {
			return fail(500, {
				error: 'Failed to save game information.' + err,
				title, key_image_url, url, url_type, disclosed, disclosure_text, notes
			});
		}
	}
} satisfies Actions;
