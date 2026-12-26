import z from "zod";

export const pageInfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().nullable(),
  prev: z.string().nullable(),
});
export function paginatedSchema<T extends z.ZodType>(itemSchema:T){
  // منظور از extends z.ZodType 
  // اینه  که 
  // T
  // حتما باید یک Schema باشه
  return z.object({
    info:pageInfoSchema,
    results:z.array(itemSchema)
  })

}
export type ApiErrorKind='http'|'network'|'timeout';

export class ApiError extends Error {
  status: number|null;
  kind:ApiErrorKind;
  constructor(kind:ApiErrorKind,status: number|null=null, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.kind=kind
  }
}