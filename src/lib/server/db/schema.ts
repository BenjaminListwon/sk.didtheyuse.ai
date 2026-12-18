import { sql } from "drizzle-orm";
import {
	pgEnum,
	pgTable,
	boolean,
	varchar,
	json,
	text, 
	timestamp,
	uuid 
} from 'drizzle-orm/pg-core';
import { v7 as uuidv7 } from 'uuid';

export const vgPlatformEnum = pgEnum('url_type', [
	'steam', 
	'itch', 
	'other'
]);

export const vgReportingTargetEnum = pgEnum('url_type', [
	'game', 
	'developer', 
	'publisher'
]);



export const vg_game = pgTable('vg_game', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	title: text('title')
		.notNull(),
	image_url: text('image_url')
		.default(''),
	is_featured: boolean('is_featured')
		.default(false),
	has_disclosure: boolean('has_disclosure')
		.default(false),
	has_reporting: boolean('has_reporting')
		.default(false),
	has_editorial: boolean('has_editorial')
		.default(false)
});



export const vg_platform_info = pgTable('vg_platform_info', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	platform: vgPlatformEnum(),
	platform_id: varchar('platform_id', { length: 64 })
		.notNull(),
	platform_url: text('platform_url')
		.default(''),
	platform_is_released: boolean('platform_is_released')
		.default(false),
	platform_release_date: timestamp('platform_release_date')
		.default(sql`null`),
	platform_planned_release_date: varchar('platform_planned_release_date', { length: 64 })
		.default(''),
	platform_data: json('platform_data')
		.default({})
});



export const vg_disclosure = pgTable('vg_disclosure', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	platform: vgPlatformEnum(),
	disclosure_text: text('disclosure_text')
		.default('')
});



export const vg_editorial = pgTable('vg_editorial', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	notes: text('notes')
		.default('')
});




export const vg_developer = pgTable('vg_developer', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	name: varchar('name', { length: 256 })
		.notNull(),
	urls: json('urls')
		.default('[]')
});



export const vg_publisher = pgTable('vg_publisher', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	name: varchar('name', { length: 256 })
		.notNull(),
	urls: json('urls')
		.default('[]')
});



export const vg_reporting = pgTable('vg_reporting', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	date_created: timestamp('date_created')
		.$defaultFn(() => new Date())
		.notNull(),
	date_updated: timestamp('date_updated')
		.$defaultFn(() => new Date())
		.$onUpdate(() => new Date())
		.notNull(),
	url: text('url')
		.notNull(),
	extract: text('extract')
		.default('')
});



export const vg_category = pgTable('vg_category', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	name: varchar('name', { length: 256 })
		.notNull()
});


export const vg_genre = pgTable('vg_genre', {
	id: uuid('id')
		.primaryKey()
		.$defaultFn(() => uuidv7()),
	name: varchar('name', { length: 256 })
		.notNull()
});






export const vg_game_developer = pgTable('vg_game_developer', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	developer_id: uuid('developer_id')
		.references(() => vg_developer.id)
});



export const vg_game_publisher = pgTable('vg_game_publisher', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	publisher_id: uuid('publisher_id')
		.references(() => vg_publisher.id)
});



export const vg_reporting_map = pgTable('vg_reporting_map', {
	reporting_id: uuid('reporting_id')
		.references(() => vg_reporting.id),
	target_id: uuid('target_id'),
	target_type: vgReportingTargetEnum()
});


export const vg_game_category = pgTable('vg_game_category', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	category_id: uuid('category_id')
		.references(() => vg_category.id)
});


export const vg_game_genre = pgTable('vg_game_genre', {
	game_id: uuid('game_id')
		.references(() => vg_game.id),
	genre_id: uuid('genre_id')
		.references(() => vg_genre.id)
});
