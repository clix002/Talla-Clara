import { z } from "zod";

const appId = z.string().regex(/^[a-z0-9-]+$/);

export function productImageUrl(imageKey: string | null): string | null {
	if (!imageKey || !/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(imageKey)) {
		return null;
	}

	const id = appId.parse(process.env.UPLOADTHING_APP_ID);
	return `https://${id}.ufs.sh/f/${imageKey}`;
}
