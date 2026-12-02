import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { db } from '#lib/server/db/index.ts';
import { game, game_disclosure } from '#lib/server/db/schema.ts';

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		const title = formData.get('title');
        const key_image_url = formData.get('key_image_url');
        
        const date_checked = new Date();
        const url = formData.get('url');
        const url_type = formData.get('url_type');
        const disclosed = formData.get('disclosed');
        const disclosure_text = formData.get('disclosure_text');
        const notes = formData.get('notes');
        
		// Basic type & presence validation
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
