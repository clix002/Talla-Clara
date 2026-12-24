CREATE INDEX "users_created_at_id_idx" ON "users" ("created_at" DESC NULLS LAST,"id" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "products_category_idx" ON "products" ("category_id");--> statement-breakpoint
CREATE INDEX "variants_color_idx" ON "variants" ("color_id");--> statement-breakpoint
CREATE INDEX "variants_size_idx" ON "variants" ("size_id");--> statement-breakpoint
CREATE INDEX "variants_price_idx" ON "variants" ("price_cents","id");