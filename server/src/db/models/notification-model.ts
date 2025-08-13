import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";

export class Notification extends CrudBase {
  static table = 'notifications';

  public id!: number;
  public workspaceId!: number;
  public departmentId!: number;
  public userId!: number;
  public description!: string;
  public seen!: boolean;
  public endpoint!: string;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }
}