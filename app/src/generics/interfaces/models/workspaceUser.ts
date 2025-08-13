import { Permissions } from "generics/enums/permissions-enums";
import { User } from "generics/interfaces/models/user";

export interface WorkspaceUser {
  user: User;
  workspaceId: number;
  permissionLevel: Permissions;
}

export interface UpdateWorkspaceUser {
  permissionLevel: Permissions;
}