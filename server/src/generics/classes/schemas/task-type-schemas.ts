import { TaskType } from "@/db/models/task-type-model";
import { BaseModel } from "@/generics/classes/base-model";
import { Optional } from "@/generics/classes/optional";
import { TagSchema } from "@/generics/classes/schemas/tag-schemas";
import { objectTitleValidator } from "@/generics/classes/schemas/validators/object-title-validator";
import { NewTaskType } from "@/generics/interfaces/models/task-type-interfaces";

export class InsertTaskTypeSchema extends BaseModel<NewTaskType> {
  public static departmentId = Number;
  public static title = String;
  public static tagIds = Number; //Array;

  constructor(kwargs: Partial<NewTaskType> = {}) {
    super(kwargs);
    this.validateProperty("title", objectTitleValidator);
  }
}

export class TaskTypeSchema extends BaseModel<TaskType> {
  public static id = Number;
  public static departmentId = Number;
  public static title = String;
  public static tags = new Optional(TagSchema); //Array;
  public static createdAt = Date;

  constructor(kwargs: Partial<TaskType> = {}) {
    super(kwargs);
  }
}