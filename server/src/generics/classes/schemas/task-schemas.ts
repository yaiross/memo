import { Task } from "@/db/models/task-model";
import { BaseModel } from "@/generics/classes/base-model";
import { Optional } from "@/generics/classes/optional";
import { TagSchema } from "@/generics/classes/schemas/tag-schemas";
import { TaskTypeSchema } from "@/generics/classes/schemas/task-type-schemas";
import { UserSchema } from "@/generics/classes/schemas/user-schemas";
import { TaskStatuses } from "@/generics/enums/status-enums";
import { TaskLocations } from "@/generics/enums/task-enums";
import { NewTask, TaskMeta, UpdateTask } from "@/generics/interfaces/models/task-interfaces";

export class TaskMetaSchema extends BaseModel<TaskMeta> {
  public static ownerMessageCount = 0;
  public static assigneeMessageCount = 0;

  constructor(kwargs: Partial<TaskMeta> = {}) {
    super(kwargs);
  }
}

export class InsertTaskSchema extends BaseModel<NewTask> {
  public static ownerId = Number;
  public static assigneeId = new Optional(Number);
  public static departmentId = Number;
  public static taskTypeId = Number;
  public static tagIds = Number; //Array
  public static title = new Optional(String);
  public static description = String;
  public static location = TaskLocations;
  public static status = TaskStatuses.OPEN;
  public static dueDate = new Optional(Date);
  public static meta = new TaskMetaSchema();
  public static priority = Number;

  constructor(kwargs: Partial<NewTask> = {}) {
    super(kwargs);
  }
}

export class TaskSchema extends BaseModel<Task> {
  public static id = Number;
  public static departmentId = Number;
  public static owner = UserSchema;
  public static assignee = new Optional(UserSchema);
  public static departmentTitle = String;
  public static title = String;
  public static taskType = TaskTypeSchema;
  public static tags = new Optional(TagSchema); //Array
  public static description = new Optional(String);
  public static status = String;
  public static location = TaskLocations;
  public static dueDate = new Optional(Date);
  public static meta = TaskMetaSchema;
  public static files = String; //Array
  public static priority = Number;
  public static createdAt = Date;
  public static closedAt = Date;

  constructor(kwargs: Partial<Task> = {}) {
    super(kwargs);
  }
}

export class UpdateTaskSchema extends BaseModel<UpdateTask> {
  public static title = new Optional(String);
  public static assigneeId = new Optional(Number);
  public static taskTypeId = Number;
  public static tagIds = new Optional(Number); //Array
  public static location = TaskLocations;
  public static status = TaskStatuses.OPEN;
  public static dueDate = new Optional(Date);
  public static description = new Optional(String);
  public static meta = new TaskMetaSchema();
  public static files = new Optional(String); //Array
  public static priority = new Optional(Number);

  constructor(kwargs: Partial<UpdateTask> = {}) {
    super(kwargs);
  }
}