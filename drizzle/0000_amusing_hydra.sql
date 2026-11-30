CREATE TYPE "public"."url_type" AS ENUM('steam', 'itch', 'other');--> statement-breakpoint
CREATE TABLE "game" (
	"id" uuid PRIMARY KEY NOT NULL,
	"date_created" timestamp,
	"date_updated" timestamp,
	"title" text NOT NULL,
	"key_image_url" text DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE "game_disclosure" (
	"game_id" uuid,
	"date_checked" timestamp,
	"url" text NOT NULL,
	"url_type" "url_type",
	"disclosed" boolean DEFAULT false,
	"disclosure_text" text DEFAULT '',
	"notes" text DEFAULT ''
);
--> statement-breakpoint
ALTER TABLE "game_disclosure" ADD CONSTRAINT "game_disclosure_game_id_game_id_fk" FOREIGN KEY ("game_id") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;