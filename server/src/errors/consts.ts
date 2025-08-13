export const STRING_LENGTH_ERROR = (name: string, min: number, max: number): string => (
  `${name} must be between ${min} and ${max} characters long`
);