import { TaskStatuses } from "generics/enums/status-enums";
import { TaskLocations } from "generics/enums/task-enums";
import { Tag } from "generics/interfaces/models/tag";
import { TaskType } from "generics/interfaces/models/task-type";
import { User } from "generics/interfaces/models/user";

export interface TaskMeta {
  ownerMessageCount: number;
  assigneeMessageCount: number;
}

export interface NewTask {
  title: string;
  assigneeId?: number;
  taskTypeId: number;
  tagIds?: number[];
  description?: string;
  location: TaskLocations;
  dueDate?: Date;
  priority: number;
}

export interface Task {
  id: number;
  departmentId: number;
  owner: User;
  departmentTitle: string;
  assignee?: User;
  taskType: TaskType;
  tags?: Tag[];
  title: string;
  description?: string;
  status: TaskStatuses;
  location: TaskLocations;
  meta: TaskMeta;
  files?: string[];
  dueDate?: Date;
  priority: number;
  createdAt: Date;
  closedAt: Date;
}

export interface UpdateTask {
  title?: string;
  taskTypeId?: number;
  tagIds?: number[];
  status?: TaskStatuses;
  description?: string;
  assigneeId?: number | null;
  location?: TaskLocations;
  dueDate?: Date;
  meta?: TaskMeta;
  priority?: number;
}