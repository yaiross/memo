import { APIFilter, Response } from "generics/interfaces/api";

export type TableAPI<T> = { (filter: APIFilter): Promise<Response<T[]>> | Promise<Response<T[]>[]> | undefined; };