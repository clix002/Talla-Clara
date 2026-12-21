import { memoize } from "es-toolkit";

const LOCALE = "es-PE";
const DEFAULT_CURRENCY = "PEN";
const CENTS_PER_UNIT = 100;

const currencyFormatter = memoize(
	(currency: string) =>
		new Intl.NumberFormat(LOCALE, {
			style: "currency",
			currency,
			minimumFractionDigits: 0,
		}),
);

export function fromCents(cents: number) {
	return cents / CENTS_PER_UNIT;
}

export function toCents(amount: number) {
	return Math.round(amount * CENTS_PER_UNIT);
}

export function formatPrice(priceCents: number, currency = DEFAULT_CURRENCY) {
	return currencyFormatter(currency).format(fromCents(priceCents));
}
