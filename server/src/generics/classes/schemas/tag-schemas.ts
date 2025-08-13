import { Tag } from "@/db/models/tag-model";
import { BaseModel } from "@/generics/classes/base-model";
import { NewTag } from "@/generics/interfaces/models/tag-interfaces";

export class InsertTagSchema extends BaseModel<NewTag> {
  public static departmentId = Number;
  public static title = String;

  constructor(kwargs: Partial<NewTag> = {}) {
    super(kwargs);
  }
}

export class TagSchema extends BaseModel<Tag> {
  public static id = Number;
  public static departmentId = Number;
  public static title = String;
  public static createdAt = Date;

  constructor(kwargs: Partial<Tag> = {}) {
    super(kwargs);
  }
}