export class BaseResponse<T> {
  public data: T | null;
  public meta: Object;

  constructor(data: T | null = null, meta: Object = {}) {
    this.data = data;
    this.meta = meta;
  }
}