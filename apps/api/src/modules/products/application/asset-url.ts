import { z } from "zod";

const appId = z.string().regex(/^[a-z0-9-]+$/);

export function productAssetUrl(key: string | null): string | null {
	if (!key || !/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(key)) {
		return null;
	}

	const id = appId.parse(process.env.UPLOADTHING_APP_ID);
	return `https://${id}.ufs.sh/f/${key}`;
}

export function productImageUrls(
	images: { colorId: string; imageKey: string }[],
) {
	return Object.fromEntries(
		images.map(({ colorId, imageKey }) => [colorId, productAssetUrl(imageKey)]),
	);
}
