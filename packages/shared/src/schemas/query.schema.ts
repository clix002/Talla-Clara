import { z } from "zod";

export const queryInteger = z
	.union([z.number(), z.string().regex(/^\d+$/).transform(Number)])
	.pipe(z.int32().nonnegative());
