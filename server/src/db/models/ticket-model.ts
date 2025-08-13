import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { TaskStatuses } from "@/generics/enums/status-enums";

export class Ticket extends CrudBase {
  static table = 'tickets';

  public id!: number;
  public userId!: number;
  public workspaceId!: number;
  public departmentId!: number;
  public contactPhone!: string;
  public contactName!: string;
  public description!: string;
  public status!: TaskStatuses;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }
}