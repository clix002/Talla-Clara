CREATE TABLE "product_images" (
	"product_id" text,
	"color_id" text,
	"image_key" text NOT NULL,
	CONSTRAINT "product_images_pkey" PRIMARY KEY("product_id","color_id")
);
--> statement-breakpoint
ALTER TABLE "product_images" ADD CONSTRAINT "product_images_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "product_images" ADD CONSTRAINT "product_images_color_id_colors_id_fkey" FOREIGN KEY ("color_id") REFERENCES "colors"("id");