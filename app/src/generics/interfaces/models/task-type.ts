import { Tag } from "generics/interfaces/models/tag";

export interface NewTaskType {
  title: string;
  tagsIds?: number[];
}

export interface TaskType {
  id: number;
  departmentId: number;
  title: string;
  tags?: Tag[];
  createdAt: Date;
}

export interface UpdateTaskType {
  title: string;
  tagsIds?: number[];
}
