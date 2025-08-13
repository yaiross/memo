import { UserWorkspace } from "generics/interfaces/models/workspace";

export interface UserMeta {
  defaultWorkspaceId: number;
  defaultDepartmentId?: number;
}

export interface UserPermissions {
  canExist: boolean;
}

export interface User {
  mi: number;
  isAdmin: boolean;
  firstName: string;
  lastName: string;
  meta: UserMeta;
  permissions: UserPermissions;
  workspaces: UserWorkspace[];
  createdAt: Date;
}

export interface Soldier {
  mi: number;
  firstName: string;
  lastName: string;
}