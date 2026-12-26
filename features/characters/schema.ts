import { paginatedSchema } from "@/types/api";
import { z } from "zod";

export const characterStatusSchema = z.enum(["Alive", "Dead", "unknown"]);

export const characterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: characterStatusSchema,
  species: z.string(),
  gender: z.string(),
  origin: z.object({
    name: z.string(),
    url: z.string(),
  }),
  image: z.string().url(),
  episode: z.array(z.string()),
});
export const charactersResponseSchema=paginatedSchema(characterSchema)