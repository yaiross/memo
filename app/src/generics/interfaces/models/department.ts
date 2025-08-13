import { Permissions } from "generics/enums/permissions-enums";
import { TaskStatuses } from "generics/enums/status-enums";
import { Task } from "generics/interfaces/models/task";
import { Onboarding } from "generics/interfaces/onboarding";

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
  title: string;
}

export interface Department {
  id: number;
  ownerId: number;
  workspaceId: number;
  title: string;
  overview: DepartmentOverview;
  onboarding: Onboarding;
  createdAt: Date;
}

export interface UserDepartment extends Department {
  permission: Permissions;
}

export interface UpdateDepartment {
  title: string;
}
