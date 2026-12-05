import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: (value) => {
			// Skip check during `vite build` if DATABASE_URL is only injected at runtime
			if (building) return value ?? '';
			if (!value) throw new Error('DATABASE_URL is required');
			return value;
		}
	}
});



// export const variables = defineEnvVars({
// 	DATABASE_URL: {
// 		runtime: true,
// 		schema: (value) => {
// 			if (!value) throw new Error('DATABASE_URL is required');
// 			return value;
// 		}
// 	}
// });

// export const variables = defineEnvVars({
// 	DATABASE_URL: { description: 'The database connection string.' }
// });
