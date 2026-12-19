CREATE TABLE "counters" (
	"id" integer PRIMARY KEY NOT NULL,
	"value" integer DEFAULT 0 NOT NULL
);

--> statement-breakpoint
INSERT INTO "counters" ("id") VALUES (1);
