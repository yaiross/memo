import { Task } from "@/db/models/task-model";
import { TaskStatuses } from "@/generics/enums/status-enums";

export interface DepartmentOverviewUserStats {
  numUsers: number;
  numAdminUsers: number;
  numWriteUsers: number;
  numReadUsers: number;
}

export interface DepartmentOverviewTask {
  status: TaskStatuses;
  total: number;
}

export interface DepartmentOverview {
  userStats: DepartmentOverviewUserStats;
  tasks: Task[];
  taskStats: DepartmentOverviewTask[];
  avgTime: number;
}

export interface NewDepartment {
  ownerId: number;
  workspaceId: number;
  title: string;
}