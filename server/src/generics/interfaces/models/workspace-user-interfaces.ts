import { Permissions } from "@/generics/enums/permission-enums";

export interface NewWorkspaceUser {
  userId: number;
  workspaceId: number;
  permissionLevel: Permissions;
}