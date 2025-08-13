import { Permissions } from "generics/enums/permissions-enums";
import { User } from "generics/interfaces/models/user";

export interface NewDepartmentUser {
  userId: number;
  permissionLevel: Permissions;
}

export interface DepartmentUser {
  user: User;
  workspaceId: number;
  departmentId: Number;
  permissionLevel: Permissions;
  createdAt: Date;
}

export interface UpdateDepartmentUser {
  permissionLevel: Permissions;
}