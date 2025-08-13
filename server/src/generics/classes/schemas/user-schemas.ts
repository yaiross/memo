import { User } from "@/db/models/user-model";
import { BaseModel } from "@/generics/classes/base-model";
import { Optional } from "@/generics/classes/optional";
import { NewUser, UserMeta, UserPermissions } from "@/generics/interfaces/models/user-interfaces";
import { Soldier } from "@/services/ArmyData/interfaces";

export class UserMetaSchema extends BaseModel<UserMeta> {
  public static defaultWorkspaceId = Number;
  public static defaultDepartmentId = new Optional(Number);

  constructor(kwargs: Partial<UserMeta> = {}) {
    super(kwargs);
  }
}

export class UserPermissionsSchema extends BaseModel<UserPermissions> {
  public static canExist = Boolean(true);

  constructor(kwargs: Partial<UserPermissions> = {}) {
    super(kwargs);
  }
}

export class InsertUserSchema extends BaseModel<NewUser> {
  public static mi = Number;
  public static firstName = String;
  public static lastName = String;
  public static isAdmin = Boolean(false);
  public static meta = new UserMetaSchema();
  public static permissions = new UserPermissionsSchema();

  constructor(kwargs: Partial<NewUser> = {}) {
    super(kwargs);
  }
}

export class UserSchema extends BaseModel<User> {
  public static mi = Number;
  public static firstName = String;
  public static lastName = String;
  public static isAdmin = Boolean;
  public static meta = UserMetaSchema;
  public static permissions = UserPermissionsSchema;
  public static createdAt = Date;

  constructor(kwargs: Partial<User> = {}) {
    super(kwargs);
  }
}

export class SoldierSchema extends BaseModel<Soldier> {
  public static mi = Number;
  public static firstName = String;
  public static lastName = String;

  constructor(kwargs: Partial<Soldier> = {}) {
    super(kwargs);
  }
}