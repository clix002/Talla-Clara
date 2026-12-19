import { z } from "zod";

export const counterSchema = z.object({ value: z.int32() });
export const counterActionSchema = z.enum(["increment", "decrement", "reset"]);
export type Counter = z.infer<typeof counterSchema>;
export type CounterAction = z.infer<typeof counterActionSchema>;
