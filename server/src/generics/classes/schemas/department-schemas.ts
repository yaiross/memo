import { Department } from "@/db/models/department-model";
import { BaseModel } from "@/generics/classes/base-model";
import { OnboardingSchema } from "@/generics/classes/schemas/onboarding-schemas";
import { TaskSchema } from "@/generics/classes/schemas/task-schemas";
import { objectTitleValidator } from "@/generics/classes/schemas/validators/object-title-validator";
import { Permissions } from "@/generics/enums/permission-enums";
import { TaskStatuses } from "@/generics/enums/status-enums";
import { DepartmentOverviewTask, DepartmentOverview, NewDepartment, DepartmentOverviewUserStats } from "@/generics/interfaces/models/department-interfaces";

export class UserStatsSchema extends BaseModel<DepartmentOverviewUserStats> {
  public static numUsers = Number;
  public static numAdminUsers = Number;
  public static numWriteUsers = Number;
  public static numReadUsers = Number;

  constructor(kwargs: Partial<DepartmentOverviewUserStats> = {}) {
    super(kwargs);
  }
}

export class TaskStatsSchema extends BaseModel<DepartmentOverviewTask> {
  public static status = TaskStatuses;
  public static total = Number;

  constructor(kwargs: Partial<DepartmentOverviewTask> = {}) {
    super(kwargs);
  }
}

export class DepartmentOverviewSchema extends BaseModel<DepartmentOverview> {
  public static userStats = UserStatsSchema;
  public static tasks = TaskSchema;
  public static taskStats = TaskStatsSchema;
  public static avgTime = Number;

  constructor(kwargs: Partial<DepartmentOverview> = {}) {
    super(kwargs);
  }
}

export class InsertDepartmentSchema extends BaseModel<NewDepartment> {
  public static ownerId = Number;
  public static workspaceId = Number;
  public static title = String;
  public static onboarding = new OnboardingSchema();

  constructor(kwargs: Partial<NewDepartment> = {}) {
    super(kwargs);
    this.validateProperty("title", objectTitleValidator);
  }
}

export class DepartmentSchema extends BaseModel<Department> {
  public static id = Number;
  public static ownerId = Number;
  public static workspaceId = Number;
  public static title = String;
  public static overview = DepartmentOverviewSchema;
  public static onboarding = OnboardingSchema;
  public static createdAt = Date;

  constructor(kwargs: Partial<Department> = {}) {
    super(kwargs);
  }
}

export class UserDepartmentSchema extends BaseModel<Department> {
  public static id = Number;
  public static ownerId = Number;
  public static workspaceId = Number;
  public static title = String;
  public static permission = Permissions;
  public static overview = DepartmentOverviewSchema;
  public static createdAt = Date;

  constructor(kwargs: Partial<Department> = {}) {
    super(kwargs);
  }
}