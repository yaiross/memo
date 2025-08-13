import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";

export class Kasam extends CrudBase {
  static table = 'kasams';

  public id!: number;
  public title!: string;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }
}