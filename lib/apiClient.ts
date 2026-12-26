import { ApiError } from "@/types/api";
import { env } from "./env";
import { ZodType } from "zod";
const BASE_URL = env.RICKMORTY_API_URL;
const TIMEOUT_MS = 60_000;
//60 ثانیه 
export async function apiClient<T>(
  path: string,
schema:ZodType<T>,
// zodType 
// تایپ کلی اسکما هست که خروجی اش دقیقا 
// T هست
  init?: RequestInit,
): Promise<T> {
  let res:Response;
  try{
    res=await fetch(`${BASE_URL}${path}`, {...init,signal:AbortSignal.timeout(TIMEOUT_MS)});
  }
  catch(error){
      if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new ApiError("timeout",null, "Request timed out");
    }
    throw new ApiError("network",null, "Network error");
  }
if(!res.ok){
  throw new ApiError('http', res.status,`Request failed: ${res.status}`)
}
const json:unknown=await res.json()
  return schema.parse(json);
}
// <T>
// Generic 
// هست یعنی نگه دارنده type 
// ما موقع نوشتن این تایپ نمیدونیم تایپ خروجی این تابع چیه و  تصمیمش رو میسپریم به کسی که این تابع رو صدا زده

// RequestInit
// یک تایپ داخلی هست برای آرگومان دوم 
// fetch 


// اگر به هر دلیلی درخواست به سرور نرسه یا سرور جوابی نده میفته تو catch 
// اگر سرور جواب بده ولی جوابش مناسب نباشه و status 200-299
// نباشه، میره تو فرایند 
// (!res.ok)