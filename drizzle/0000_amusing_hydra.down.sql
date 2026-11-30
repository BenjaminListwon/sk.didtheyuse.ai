DROP TABLE IF EXISTS "public"."game" CASCADE;--> statement-breakpoint
ALTER TABLE "public"."game_disclosure" DROP CONSTRAINT "game_disclosure_game_id_game_id_fk";--> statement-breakpoint
DROP TABLE IF EXISTS "public"."game_disclosure" CASCADE;--> statement-breakpoint
DROP TYPE IF EXISTS "public"."url_type";
