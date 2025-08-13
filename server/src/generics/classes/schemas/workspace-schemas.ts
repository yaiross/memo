import { Workspace } from "@/db/models/workspace-model";
import { BaseModel } from "@/generics/classes/base-model";
import { DepartmentSchema, UserDepartmentSchema } from "@/generics/classes/schemas/department-schemas";
import { OnboardingSchema } from "@/generics/classes/schemas/onboarding-schemas";
import { Permissions } from "@/generics/enums/permission-enums";
import { WorkspaceMeta } from "@/generics/interfaces/models/workspace-interfaces";

export class WorkspaceMetaSchema extends BaseModel<WorkspaceMeta> {
  public static color = String;

  constructor(kwargs: Partial<WorkspaceMeta> = {}) {
    super(kwargs);
  }
}

export class WorkspaceSchema extends BaseModel<Workspace> {
  public static id = Number;
  public static ownerId = Number;
  public static title = String;
  public static onboarding = OnboardingSchema;
  public static departments = DepartmentSchema; //Array
  public static meta = WorkspaceMetaSchema;
  public static createdAt = Date;

  constructor(kwargs: Partial<Workspace> = {}) {
    super(kwargs);
  }
}

export class UserWorkspaceSchema extends BaseModel<Workspace> {
  public static id = Number;
  public static userId = Number;
  public static ownerId = Number;
  public static title = String;
  public static onboarding = OnboardingSchema;
  public static departments = UserDepartmentSchema; //Array
  public static permission = Permissions;
  public static meta = WorkspaceMetaSchema;
  public static createdAt = Date;

  constructor(kwargs: Partial<Workspace> = {}) {
    super(kwargs);
  }
}