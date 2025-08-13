import { Colors } from "@/generics/enums/color-enums";
import { COLORS } from "@/generics/maps/color-maps";

export function wrapValue<T>(value: T): string | T {
  if (value === null) {
    return value;
  }
  if (typeof value === 'string') {
    return `'${value.replace(/\'/g, '\'\'')}'`;
  }
  if (typeof value === 'object') {
    return `'${JSON.stringify(value)}'`;
  }
  return value;
};

export function logger(log: string, color: Colors): string {
  return COLORS[color] + log + COLORS[Colors.DEFAULT];
}