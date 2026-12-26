import z from "zod";
import { characterStatusSchema,characterSchema, charactersResponseSchema } from "./schema";

export type CharacterStatus = z.infer<typeof characterStatusSchema>;

export type Character = z.infer<typeof characterSchema>;

export type CharactersResponse = z.infer<typeof charactersResponseSchema>
