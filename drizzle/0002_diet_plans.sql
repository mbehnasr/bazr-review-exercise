CREATE TABLE "diet_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"meals" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_diet" (
	"user_id" uuid PRIMARY KEY NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
	"plan_id" uuid NOT NULL REFERENCES "diet_plans"("id")
);
