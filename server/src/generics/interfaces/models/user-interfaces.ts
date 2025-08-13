import { UserMetaSchema } from "@/generics/classes/schemas/user-schemas";

export interface UserMeta {
  defaultWorkspaceId: number;
  defaultDepartmentId?: number | null;
}

export interface UserPermissions {
  canExist: boolean;
}

export interface NewUser {
  mi: number;
  firstName: string;
  lastName: string;
  meta: UserMetaSchema;
}