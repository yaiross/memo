import { CrudBase } from "@/db/crud-base";
import { DatabaseSession } from "@/db/database";
import { Tag } from "@/db/models/tag-model";

export class TaskType extends CrudBase {
  static table = 'task_types';

  public id!: number;
  public departmentId!: number;
  public title!: string;
  public tagIds!: number[];
  public createdAt!: Date;

  constructor(record: any, session: DatabaseSession) {
    super(record, session);
    this.init(record);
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