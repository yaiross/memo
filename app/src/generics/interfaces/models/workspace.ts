import { Permissions } from "generics/enums/permissions-enums";
import { Department, UserDepartment } from "generics/interfaces/models/department";
import { Onboarding } from "generics/interfaces/onboarding";

export interface WorkspaceMeta {
  color: string;
}

export interface NewWorkspace {
  title: string;
}

export interface Workspace {
  id: number;
  ownerId: number;
  title: string;
  onboarding: Onboarding;
  departments: Department[];
  meta: WorkspaceMeta;
  createdAt: Date;
}

export interface UserWorkspace extends Workspace {
  permission: Permissions;
  departments: UserDepartment[];
}

export interface UpdateWorkspace {
  title?: string;
}