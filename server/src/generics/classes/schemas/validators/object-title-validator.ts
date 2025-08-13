import { STRING_LENGTH_ERROR } from "@/errors/consts";
import { ArgumentsError } from "@/errors/errors";

export function objectTitleValidator(title: string): string {
  const MIN_LENGTH = 1;
  const MAX_LENGTH = 50;

  if (title.length < MIN_LENGTH || title.length > MAX_LENGTH) {
    throw new ArgumentsError(STRING_LENGTH_ERROR(title, MIN_LENGTH, MAX_LENGTH));
  }

  return title;
}