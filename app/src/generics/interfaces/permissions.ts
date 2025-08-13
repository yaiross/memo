import { Permissions } from "generics/enums/permissions-enums";

export interface WorkspacePermissionData {
  workspacePermissionLevel: Permissions;
  userId: number;
}

export interface DepartmentPermissionData {
  departmentId?: number;
  departmentPermissionLevel?: Permissions;
  userId: number;
}