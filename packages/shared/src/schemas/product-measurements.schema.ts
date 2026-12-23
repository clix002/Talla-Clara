import { id } from "@talla-clara/shared/schemas/product.schema";
import { z } from "zod";

const cm = z.number().positive();
export const garmentMeasurementsSchema = z
	.strictObject({
		neck: cm,
		chestWidth: cm,
		sleeve: cm,
		cuff: cm,
		waist: cm,
		inseam: cm,
		length: cm,
	})
	.partial()
	.required({ length: true });
export type GarmentMeasurements = z.infer<typeof garmentMeasurementsSchema>;
export const productMeasurementsSchema = z
	.array(
		z.object({
			sizeId: id,
			centimeters: garmentMeasurementsSchema,
			isExample: z.boolean(),
		}),
	)
	.default([]);
