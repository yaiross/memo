import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { Department } from "@/db/models/department-model";
import { Tag } from "@/db/models/tag-model";
import { TaskType } from "@/db/models/task-type-model";
import { User } from "@/db/models/user-model";
import { TaskStatuses } from "@/generics/enums/status-enums";
import { TaskLocations } from "@/generics/enums/task-enums";
import { TaskMeta } from "@/generics/interfaces/models/task-interfaces";

export class Task extends CrudBase {
  static table = 'tasks';

  public id!: number;
  public ownerId!: number;
  public assigneeId!: number;
  public departmentId!: number;
  public taskTypeId!: number;
  public tagIds!: number[];
  public title!: string;
  public description!: string;
  public status!: TaskStatuses;
  public location!: TaskLocations;
  public meta!: TaskMeta;
  public files!: string[];
  public dueDate!: Date;
  public priority!: number;
  public createdAt!: Date;
  public closedAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
  }

  get departmentTitle(): Promise<string | undefined> {
    return new Promise((resolve, reject) => {
      try {
        const department: Promise<Department | undefined> = Department.find<Department>(this._session, this.departmentId);
        const title: Promise<string | undefined> = department.then((department: Department | undefined) => department?.title);
        resolve(title);
      } catch (e: any) {
        reject(e);
      }
    });
  }

  get owner(): Promise<User | undefined> {
    return new Promise((resolve, reject) => {
      try {
        const owner: Promise<User | undefined> = User.find<User>(this._session, this.ownerId);
        resolve(owner);
      } catch (e: any) {
        reject(e);
      }
    });
  }

  get assignee(): Promise<User | undefined> | undefined {
    if (this.assigneeId) {
      return new Promise((resolve, reject) => {
        try {
          const assignee: Promise<User | undefined> = User.find<User>(this._session, this.assigneeId);
          resolve(assignee);
        } catch (e: any) {
          reject(e);
        }
      });
    }
  }

  get taskType() {
    return new Promise((resolve, reject) => {
      try {
        const taskType: Promise<TaskType | undefined> = TaskType.find<TaskType>(this._session, this.taskTypeId);
        resolve(taskType);
      } catch (e: any) {
        reject(e);
      }
    });
  }

  get tags() {
    return new Promise((resolve, reject) => {
      try {
        const tagPromises: Promise<Tag | undefined>[] = this.tagIds?.map(async (tagId: number) =>
          await Tag.find<Tag>(this._session, tagId)
        );
        resolve(tagPromises ? Promise.all(tagPromises) : undefined);
      } catch (e: any) {
        reject(e);
      }
    });
  }
}