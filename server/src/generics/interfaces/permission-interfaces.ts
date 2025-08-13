import { Permissions } from "@/generics/enums/permission-enums";

export interface WorkspacePermissionData {
  workspacePermissionLevel: Permissions;
  userId: number;
}

export interface DepartmentPermissionData {
  departmentId?: number;
  departmentPermissionLevel?: Permissions;
  userId: number;
}