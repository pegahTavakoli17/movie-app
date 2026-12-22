export type PageInfo = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};
export type Paginated<T> = {
  results: T[];
  info: PageInfo;
};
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