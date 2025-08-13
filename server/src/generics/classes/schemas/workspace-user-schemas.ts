import { BaseModel } from "@/generics/classes/base-model";
import { UserSchema } from "@/generics/classes/schemas/user-schemas";
import { Permissions } from "@/generics/enums/permission-enums";
import { NewWorkspaceUser } from "@/generics/interfaces/models/workspace-user-interfaces";

export class InsertWorkspaceUserSchema extends BaseModel<NewWorkspaceUser> {
  public static userId = Number;
  public static workspaceId = Number;
  public static permissionLevel = Permissions.READ;

  constructor(kwargs: Partial<NewWorkspaceUser> = {}) {
    super(kwargs);
  }
}

export class WorkspaceUserSchema extends BaseModel<NewWorkspaceUser> {
  public static workspaceId = Number;
  public static user = UserSchema;
  public static permissionLevel = Permissions;
  public static createdAt = Date;

  constructor(kwargs: Partial<NewWorkspaceUser> = {}) {
    super(kwargs);
  }
}