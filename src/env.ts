import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		runtime: true,
		schema: (value) => {
			if (!value) throw new Error('DATABASE_URL is required');
			return value;
		}
	}
});
