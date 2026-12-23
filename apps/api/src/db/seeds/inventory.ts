// Development inventory. The asset manifest supplies the actual names and image keys.
export const categoryNames = {
	jackets: "Casacas",
	shirts: "Polos",
	pants: "Pantalones",
	blazers: "Sacos",
	shorts: "Bermudas",
	sneakers: "Zapatillas",
	boots: "Botines",
	shoes: "Zapatos",
};
export const palette = {
	white: ["Blanco", "#fafafa"],
	stone: ["Piedra", "#caba9d"],
	olive: ["Verde oliva", "#68694b"],
	rust: ["Teja", "#af5336"],
	blue: ["Azul lavado", "#7594b2"],
	gray: ["Gris", "#777879"],
	navy: ["Azul marino", "#192849"],
	cocoa: ["Marrón", "#864d35"],
	black: ["Negro", "#202127"],
	wine: ["Vino", "#7e2c3e"],
	camel: ["Camel", "#ac815b"],
	orange: ["Naranja", "#ed853a"],
};
export const clothing = ["XS", "S", "M", "L", "XL"];
export const footwear = ["36", "37", "38", "39", "40", "41", "42", "43"];
const women = footwear.slice(0, 5);
const men = footwear.slice(3);
const womensSuit = ["gray", "black", "navy", "wine", "camel"] as const;
const mensSuit = ["navy", "black", "gray", "wine", "camel"] as const;
const bomber = ["olive", "black", "navy", "wine", "camel"] as const;

type Item = [
	category: keyof typeof categoryNames,
	colors: readonly (keyof typeof palette)[],
	pricePEN: number,
	labels: string[],
];
export const inventory: Record<string, Item> = {
	"05-upper": ["shirts", ["gray"], 69, clothing],
	"05-lower": ["pants", ["navy"], 139, clothing],
	"05-footwear": ["sneakers", ["cocoa"], 169, men],
	"06-upper": ["shirts", ["blue"], 59, clothing.slice(0, 4)],
	"06-lower": ["shorts", ["stone"], 99, ["S", "M", "XL"]],
	"06-footwear": ["sneakers", ["orange"], 129, footwear.slice(1, 6)],
	"07-upper": ["blazers", womensSuit, 199, clothing.slice(0, 3)],
	"07-lower": ["pants", womensSuit, 139, ["S", "M", "L"]],
	"07-footwear": ["boots", ["black"], 189, women],
	"08-upper": ["blazers", mensSuit, 249, clothing.slice(1)],
	"08-lower": ["pants", mensSuit, 159, clothing.slice(1)],
	"08-footwear": ["shoes", ["cocoa"], 199, men],
	"09-upper": ["jackets", bomber, 189, clothing.slice(1)],
	"09-lower": ["pants", ["navy"], 149, ["S", "M", "L"]],
	"09-footwear": ["sneakers", ["white"], 159, footwear.slice(2)],
	"10-upper": ["blazers", ["rust"], 169, clothing.slice(0, 4)],
	"10-lower": ["pants", ["navy"], 159, clothing],
	"10-footwear": ["sneakers", ["white"], 179, women],
};
