import {
	type GarmentMeasurements,
	garmentMeasurementsSchema,
} from "@talla-clara/shared/schemas/product-measurements.schema";
import { clothing, inventory } from "@/db/seeds/inventory";

// Illustrative size M measurements in cm. No sizing recommendations use these values.
const examples: Record<string, GarmentMeasurements> = {
	"05-upper": { neck: 40, chestWidth: 52, sleeve: 21, length: 70 },
	"06-upper": { neck: 39, chestWidth: 50, sleeve: 20, length: 68 },
	"07-upper": { neck: 38, chestWidth: 48, sleeve: 59, cuff: 24, length: 62 },
	"08-upper": { neck: 41, chestWidth: 54, sleeve: 63, cuff: 27, length: 74 },
	"09-upper": { neck: 42, chestWidth: 54, sleeve: 60, cuff: 22, length: 56 },
	"10-upper": { neck: 39, chestWidth: 49, sleeve: 43, cuff: 27, length: 68 },
	"05-lower": { waist: 82, inseam: 80, length: 106 },
	"06-lower": { waist: 80, inseam: 22, length: 48 },
	"07-lower": { waist: 74, inseam: 73, length: 98 },
	"08-lower": { waist: 84, inseam: 79, length: 105 },
	"09-lower": { waist: 80, inseam: 78, length: 103 },
	"10-lower": { waist: 76, inseam: 78, length: 105 },
};
const increments = {
	neck: 1,
	chestWidth: 2,
	sleeve: 1,
	cuff: 1,
	length: 2,
	waist: 4,
	inseam: 1,
} satisfies Record<keyof GarmentMeasurements, number>;

export function exampleMeasurements(productId: string) {
	const base = examples[productId];
	if (!base) return [];
	return inventory[productId][3].map((label) => {
		const offset = clothing.indexOf(label) - clothing.indexOf("M");
		const values = Object.entries(base).map(([key, value]) => [
			key,
			value + offset * increments[key as keyof GarmentMeasurements],
		]);
		return {
			productId,
			sizeId: label.toLowerCase(),
			centimeters: garmentMeasurementsSchema.parse(Object.fromEntries(values)),
			isExample: true,
		};
	});
}
