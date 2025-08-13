import { Permissions } from "@/generics/enums/permission-enums";

export interface NewDepartmentUser {
  userId: number;
  workspaceId: number;
  departmentId: number;
  permissionLevel: Permissions;
}