import { TaskMessage } from "@/db/models/task-message-model";
import { BaseModel } from "@/generics/classes/base-model";
import { UserSchema } from "@/generics/classes/schemas/user-schemas";
import { NewTaskMessage } from "@/generics/interfaces/models/task-message-interfaces";

export class InsertTaskMessageSchema extends BaseModel<NewTaskMessage> {
  public static senderId = Number;
  public static taskId = Number;
  public static content = String;

  constructor(kwargs: Partial<NewTaskMessage> = {}) {
    super(kwargs);
  }
}

export class TaskMessageSchema extends BaseModel<TaskMessage> {
  public static id = Number;
  public static sender = UserSchema;
  public static taskId = Number;
  public static content = String;
  public static createdAt = Date;

  constructor(kwargs: Partial<TaskMessage> = {}) {
    super(kwargs);
  }
}