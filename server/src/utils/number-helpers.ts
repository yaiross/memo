export function isNumber(val: any): boolean {
  const isArray: boolean = Array.isArray(val);
  const isEmptyString: boolean = val === '';

  try {
    // Must test since [] % 1 === 0
    if (isArray) {
      return false;
    }

    // Must test since '' % 1 === 0
    else if (isEmptyString) {
      return false;
    }

    // Test that val is not a number
    else if (val % 1 !== 0) {
      return false;
    }

  } catch (e: any) {
    // Val as {} returns error and will be caught here
    return false;
  }

  return true;
}