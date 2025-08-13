export function isObject(val: any): boolean {
  try {
    if (typeof val === 'object' && val.constructor === Object) {
      return true;
    }
    return false;
  } catch (e: any) {
    return false;
  }
}

export function isEmpty(object: Record<string, any>): boolean {
  return Object.keys(object).length < 1;
}