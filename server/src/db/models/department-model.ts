import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { Task } from "@/db/models/task-model";
import { TaskSchema } from "@/generics/classes/schemas/task-schemas";
import { Permissions } from "@/generics/enums/permission-enums";
import { TaskStatuses } from "@/generics/enums/status-enums";
import { DepartmentOverview, DepartmentOverviewUserStats } from "@/generics/interfaces/models/department-interfaces";
import { Onboarding } from "@/generics/interfaces/onboarding-interfaces";
import { camelizeKeys } from 'humps';

export class Department extends CrudBase {
  static table = 'departments';

  public id!: number;
  public ownerId!: number;
  public workspaceId!: number;
  public title!: string;
  public onboarding!: Onboarding;
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get overview(): Promise<DepartmentOverview> {
    return new Promise((resolve, reject) => {
      Promise.all([this.getUsers(), this.getTasks(), this.getTaskStats(), this.getAvg()]).then((result) => {
        const userStats = result[0];
        const tasks = result[1];
        const taskStats = result[2];
        const avgTime = result[3];

        const overview: DepartmentOverview = { userStats, tasks, taskStats, avgTime };
        resolve(overview);
      }).catch((e: any) => {
        reject(e);
      });
    });
  }

  private async getUsers(): Promise<DepartmentOverviewUserStats> {
    const usersQuery = `SELECT * FROM department_users WHERE department_id = ${this.id}`;
    const queryData: Record<string, any>[] = (await this._session.query(usersQuery)).rows;
    const camelizedQueryData: Record<string, any>[] = queryData.map((datum: Record<string, any>) => camelizeKeys(datum));
    const userStats: DepartmentOverviewUserStats = { numUsers: 0, numAdminUsers: 0, numWriteUsers: 0, numReadUsers: 0 };

    for (let i = 0; i < camelizedQueryData.length; i++) {
      if (camelizedQueryData[i].permissionLevel === Permissions.ADMIN) {
        userStats.numAdminUsers++;
      } else if (camelizedQueryData[i].permissionLevel === Permissions.WRITE) {
        userStats.numWriteUsers++;
      } else if (camelizedQueryData[i].permissionLevel === Permissions.READ) {
        userStats.numReadUsers++;
      }
    }
    userStats.numUsers = userStats.numAdminUsers + userStats.numWriteUsers + userStats.numReadUsers;
    return userStats;
  }

  private async getTasks(): Promise<Task[]> {
    const tasksQuery = `SELECT * FROM tasks WHERE department_id = ${this.id} ORDER BY created_at DESC LIMIT 3`;
    const queryData: Record<string, any>[] = (await this._session.query(tasksQuery)).rows;
    const camelizedQueryData: Record<string, any>[] = queryData.map((datum: Record<string, any>) => camelizeKeys(datum));
    const tasks: Task[] = camelizedQueryData.map((datum: Record<string, any>) => new Task(datum, this._session));
    const taskSchemas: any = await Promise.all(tasks.map(async (task: Task) => await TaskSchema.fromOrm(task as any)));
    return taskSchemas;
  }

  private async getTaskStats(): Promise<{ status: TaskStatuses, total: number; }[]> {
    const taskStatsQuery = `SELECT status, COUNT(id) AS total FROM tasks WHERE department_id = ${this.id} GROUP BY status`;
    return (await this._session.query(taskStatsQuery)).rows;
  }

  private async getAvg(): Promise<number> {
    const avgTimeQuery = `SELECT AVG(DATE_PART('day', closed_at - created_at)) AS avgDateTime FROM tasks WHERE department_id = ${this.id}`;
    const avgTime = (await this._session.query(avgTimeQuery)).rows;
    return avgTime[0]["avgDateTime"] || 0;
  }
}