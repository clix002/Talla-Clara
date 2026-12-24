import { defineRelations } from "drizzle-orm";
import { user } from "@/db/schemas/auth";

export const usersRelations = defineRelations({ users: user });
