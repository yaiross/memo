import { Notification } from "@/db/models/notification-model";
import { BaseModel } from "@/generics/classes/base-model";
import { Optional } from "@/generics/classes/optional";
import { NewNotification, UpdateNotification } from "@/generics/interfaces/models/notification-interfaces";

export class InsertNotificationSchema extends BaseModel<NewNotification> {
  public static workspaceId = Number;
  public static departmentId = new Optional(Number);
  public static userId = new Optional(Number);
  public static description = String;
  public static seen = Boolean(false);
  public static endpoint = new Optional(String);

  constructor(kwargs: Partial<NewNotification> = {}) {
    super(kwargs);
  }
}

export class NotificationSchema extends BaseModel<Notification> {
  public static id = Number;
  public static workspaceId = Number;
  public static departmentId = new Optional(Number);
  public static userId = new Optional(Number);
  public static description = String;
  public static seen = Boolean(false);
  public static createdAt = Date;
  public static endpoint = new Optional(String);

  constructor(kwargs: Partial<Notification> = {}) {
    super(kwargs);
  }
}

export class UpdateNotificationSchema extends BaseModel<UpdateNotification> {
  public static seen = Boolean(true);

  constructor(kwargs: Partial<UpdateNotification> = {}) {
    super(kwargs);
  }
}