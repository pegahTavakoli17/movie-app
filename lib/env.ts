import z from "zod";

const envSchema = z.object({
  RICKMORTY_API_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
// export type Env = z.infer<typeof envSchema>;
// typeScript 
// زمان اجرا تایپ رو چک میکنه(زمان کامپایل) ولی 
// zod یا همون schema 
// زمان اجرا تایپ رو چک میکنه و میتونه متغیر بیرونی مثل همین متغیرهای محیطی رو چک کنه 

// env 
// الان یک خروجی تایپ دار به ما برمیگردونه 