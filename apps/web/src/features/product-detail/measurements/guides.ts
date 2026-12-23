import type { GarmentMeasurements } from "@talla-clara/shared/schemas/product-measurements.schema";

type Point = [number, number];
export interface Guide {
	metric: keyof GarmentMeasurements;
	label: string;
	start: Point;
	end: Point;
	caption: Point;
	ellipse?: boolean;
}

// Coordinates on the square product photos, normalized to a 240 × 240 viewBox.
function top(
	neckY: number,
	shoulder: Point,
	wrist: Point,
	hem: number,
	chest: number,
): Guide[] {
	const [x, y] = wrist;
	return [
		{
			metric: "neck",
			label: "Cuello",
			start: [100, neckY],
			end: [140, neckY],
			caption: [176, 10],
			ellipse: true,
		},
		{
			metric: "chestWidth",
			label: "Ancho de pecho",
			start: [120 - chest, 110],
			end: [120 + chest, 110],
			caption: [120, 110],
		},
		{
			metric: "sleeve",
			label: "Manga",
			start: shoulder,
			end: wrist,
			caption: [35, y > 180 ? 150 : 70],
		},
		{
			metric: "length",
			label: "Largo",
			start: [225, shoulder[1]],
			end: [225, hem],
			caption: [205, 145],
		},
		{
			metric: "cuff",
			label: "Puño",
			start: [240 - x - 13, y],
			end: [240 - x + 13, y],
			caption: [139, 229],
			ellipse: true,
		},
	];
}

function bottom(
	waistY: number,
	width: number,
	crotch: number,
	hem: number,
	edge: number,
): Guide[] {
	return [
		{
			metric: "waist",
			label: "Contorno de cintura",
			start: [120 - width, waistY],
			end: [120 + width, waistY],
			caption: [120, 3],
			ellipse: true,
		},
		{
			metric: "inseam",
			label: "Entrepierna",
			start: [120, crotch],
			end: [120, hem],
			caption: [120, (crotch + hem) / 2],
		},
		{
			metric: "length",
			label: "Largo",
			start: [127 + width, waistY],
			end: [edge, hem],
			caption: [205, 100],
		},
	];
}

export const photoGuides: Record<string, Guide[]> = {
	"05-upper": top(24, [51, 42], [48, 101], 223, 53),
	"06-upper": top(22, [52, 40], [39, 101], 227, 54),
	"07-upper": top(33, [64, 50], [43, 215], 210, 41),
	"08-upper": top(27, [61, 49], [39, 219], 228, 49),
	"09-upper": top(29, [58, 51], [36, 222], 208, 57),
	"10-upper": top(22, [58, 44], [42, 165], 226, 48),
	"05-lower": bottom(16, 39, 65, 232, 174),
	"06-lower": bottom(42, 65, 132, 214, 224),
	"07-lower": bottom(26, 32, 76, 222, 163),
	"08-lower": bottom(25, 35, 75, 225, 171),
	"09-lower": bottom(20, 36, 66, 228, 170),
	"10-lower": bottom(21, 30, 76, 228, 195),
};
