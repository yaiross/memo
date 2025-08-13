import { TaskStatuses } from "@/generics/enums/status-enums";
import { TaskLocations } from "@/generics/enums/task-enums";

export interface TaskMeta {
  ownerMessageCount: number;
  assigneeMessageCount: number;
}

export interface NewTask {
  ownerId: number;
  assigneeId?: number;
  departmentId: number;
  taskTypeId: number;
  tagIds: number[];
  title: string;
  description: string;
  location: TaskLocations;
  status?: TaskStatuses;
  dueDate?: Date;
  priority: number;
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
  files?: string[];
  priority?: number;
}