CREATE TABLE "review" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" varchar(255) NOT NULL,
	"contact_number" varchar NOT NULL,
	"product_item" varchar[],
	"select_store" varchar NOT NULL,
	"message" text,
	"review_video_link" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "username" (
	"username" text PRIMARY KEY NOT NULL,
	"password_hash" text NOT NULL
);
