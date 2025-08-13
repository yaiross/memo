import { Permissions } from "generics/enums/permissions-enums";

export const PERMISSIONS: Record<Permissions, string> = {
  [Permissions.READ]: 'קריאה',
  [Permissions.WRITE]: 'כתיבה',
  [Permissions.ADMIN]: 'ניהול',
};