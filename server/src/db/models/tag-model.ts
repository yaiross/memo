import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";

export class Tag extends CrudBase {
  static table = 'tags';

  public id!: number;
  public departmentId!: number;
  public title!: string;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }
}