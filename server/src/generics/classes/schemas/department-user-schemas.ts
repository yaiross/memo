import { BaseModel } from "@/generics/classes/base-model";
import { UserSchema } from "@/generics/classes/schemas/user-schemas";
import { Permissions } from "@/generics/enums/permission-enums";
import { NewDepartmentUser } from "@/generics/interfaces/models/department-user-interfaces";

export class InsertDepartmentUserSchema extends BaseModel<NewDepartmentUser> {
  public static userId = Number;
  public static workspaceId = Number;
  public static departmentId = Number;
  public static permissionLevel = Permissions.READ;

  constructor(kwargs: Partial<NewDepartmentUser> = {}) {
    super(kwargs);
  }
}

export class DepartmentUserSchema extends BaseModel<NewDepartmentUser> {
  public static user = UserSchema;
  public static workspaceId = Number;
  public static departmentId = Number;
  public static permissionLevel = Permissions;
  public static createdAt = Date;

  constructor(kwargs: Partial<NewDepartmentUser> = {}) {
    super(kwargs);
  }
}