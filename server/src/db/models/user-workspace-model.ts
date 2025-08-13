import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { Department } from "@/db/models/department-model";
import { Onboarding } from "@/generics/interfaces/onboarding-interfaces";
import { QueryResult } from "pg";
import { camelizeKeys } from 'humps';
import { Permissions } from "@/generics/enums/permission-enums";

/* NOT A DB MODEL */
export class UserWorkspace extends CrudBase {
  static table = 'workspaces';

  public id!: number;
  public ownerId!: number;
  public userId!: number;
  public title!: string;
  public onboarding!: Onboarding;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get permission() {
    return new Promise((resolve, reject) => {
      const query = `
          SELECT workspace_users.permission_level as permission
          FROM workspace_users
          WHERE workspace_users.workspace_id = ${this.id} AND workspace_users.user_id = ${this.userId}
        `.trim();
      this._session.query(query).then((data: QueryResult) => {
        const queryData: Record<string, any>[] = data.rows;
        const camelizedQueryData: Record<string, any>[] = queryData.map((datum: Record<string, any>) => camelizeKeys(datum));
        const workspacePermission: Permissions = camelizedQueryData[0].permission;
        resolve(workspacePermission);
      }).catch((e: any) => {
        reject(e);
      });
    });
  }

  get departments() {
    return new Promise((resolve, reject) => {
      const query = `
          SELECT departments.*, department_users.permission_level as permission
          FROM departments
          JOIN department_users ON departments.id = department_users.department_id
          WHERE department_users.workspace_id = ${this.id} AND department_users.user_id = ${this.userId}
        `.trim();
      this._session.query(query).then((data: QueryResult) => {
        const queryData: Record<string, any>[] = data.rows;
        const camelizedQueryData: Record<string, any>[] = queryData.map((datum: Record<string, any>) => camelizeKeys(datum));
        const departments: Department[] = camelizedQueryData.map((datum: Record<string, any>) => new Department(datum, this._session));
        resolve(departments);
      }).catch((e: any) => {
        reject(e);
      });
    });
  }
}