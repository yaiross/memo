import { Colors } from "@/generics/enums/color-enums";

// ANSI escape codes for text color
export const COLORS: Record<Colors, string> = {
  [Colors.DEFAULT]: '\x1b[0m',
  [Colors.RED]: '\x1b[31m',
  [Colors.ORANGE]: '\x1b[33m\x1b[91m',
  [Colors.YELLOW]: '\x1b[33m',
  [Colors.GREEN]: '\x1b[32m',
  [Colors.BLUE]: '\x1b[34m',
  [Colors.PURPLE]: '\x1b[35m',
  [Colors.WHITE]: '\x1b[37m',
  [Colors.CYAN]: '\x1b[36m',
};