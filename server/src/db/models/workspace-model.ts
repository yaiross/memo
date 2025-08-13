import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { Department } from "@/db/models/department-model";
import { Onboarding } from "@/generics/interfaces/onboarding-interfaces";
import { QueryResult } from "pg";
import { camelizeKeys } from 'humps';

export class Workspace extends CrudBase {
  static table = 'workspaces';

  public id!: number;
  public title!: string;
  public ownerId!: number;
  public onboarding!: Onboarding;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get departments() {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT *
        FROM departments
        WHERE workspace_id = ${this.id}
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