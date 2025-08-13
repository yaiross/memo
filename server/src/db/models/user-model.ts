import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { UserMeta } from "@/generics/interfaces/models/user-interfaces";

export class User extends CrudBase {
  static table = 'users';
  static idCol = "mi";

  public mi!: number;
  public isAdmin!: boolean;
  public firstName!: string;
  public lastName!: string;
  public meta!: UserMeta;
  public createdAt!: Date;

  constructor(record: Partial<Record<keyof User, any>>, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }
};