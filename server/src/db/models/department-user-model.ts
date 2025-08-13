import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { User } from "@/db/models/user-model";
import { Permissions } from "@/generics/enums/permission-enums";

export class DepartmentUser extends CrudBase {
  static table = 'department_users';

  public id!: number;
  public userId!: number;
  public workspaceId!: number;
  public departmentId!: number;
  public permissionLevel!: Permissions;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get user(): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      try {
        const user: Promise<User | undefined> = User.find<User>(this._session, this.userId);
        resolve(user);
      } catch (e: any) {
        reject(e);
      }
    });
  }
}