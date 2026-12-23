CREATE TABLE "product_measurements" (
	"product_id" text,
	"size_id" text,
	"centimeters" jsonb NOT NULL,
	"is_example" boolean DEFAULT false NOT NULL,
	CONSTRAINT "product_measurements_pkey" PRIMARY KEY("product_id","size_id")
);
--> statement-breakpoint
ALTER TABLE "product_measurements" ADD CONSTRAINT "product_measurements_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "product_measurements" ADD CONSTRAINT "product_measurements_size_id_sizes_id_fkey" FOREIGN KEY ("size_id") REFERENCES "sizes"("id");