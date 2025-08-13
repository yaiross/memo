export function digitsValidator(requiredDigits: number | undefined): (number: number) => string | true {
  return (number: number): string | true => {
    const numDigits: number = String(number).length;

    if (!requiredDigits) return true;

    if (numDigits !== requiredDigits) {
      return `דרוש ${requiredDigits} ספרות`;
    }

    return true;
  };
}

export function charsValidator(string: string | undefined, maxChars: number): string | true {
  if (!string) return true;

  if (string.length > maxChars) {
    return `אותיות ${maxChars} מקסימום`;
  }

  return true;
}

export function tagsValidator(tags: string[] | undefined, maxTags: number): string | true {
  if (!tags) return true;

  if (tags.length > maxTags) {
    return `תגיות ${maxTags} מקסימום`;
  }

  return true;
}

export function fileNameValidator(file: File): boolean {
  return file.name.includes("''") ? false : true;
}