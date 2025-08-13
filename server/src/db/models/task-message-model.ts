import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { User } from "@/db/models/user-model";

export class TaskMessage extends CrudBase {
  static table = 'task_messages';

  public id!: number;
  public senderId!: number;
  public taskId!: number;
  public content!: string;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get sender(): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      try {
        const sender: Promise<User | undefined> = User.find<User>(this._session, this.senderId);
        resolve(sender);
      } catch (e: any) {
        reject(e);
      }
    });
  }
}