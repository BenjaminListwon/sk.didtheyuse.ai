import {
	pgEnum,
	pgTable,
	boolean,
	integer,
	json,
	serial, 
	text, 
	timestamp,
	uuid 
} from 'drizzle-orm/pg-core';
import { v7 as uuidv7 } from 'uuid';

export const gameUrlTypeEnum = pgEnum('url_type', ['steam', 'itch', 'other']);


export const vg_info = pgTable('vg_info', {
	id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date()),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date()),
	title: text('title').notNull(),
	key_image_url: text('key_image_url').default('')
});


export const vg_disclosure = pgTable('vg_disclosure', {
	game_id: uuid('game_id').references(() => vg_info.id),
	date_checked: timestamp('date_checked')
		.$defaultFn(() => new Date()),
	url: text('url').notNull(),
	url_type: gameUrlTypeEnum(),
	disclosed: boolean('disclosed').default(false),
	disclosure_text: text('disclosure_text').default(''),
	notes: text('notes').default('')
});
