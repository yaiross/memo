import { NewDepartment } from "generics/interfaces/models/department";
import { NewTag } from "generics/interfaces/models/tag";
import { NewTaskType } from "generics/interfaces/models/task-type";

export interface Onboarding {
  complete: boolean;
}

export interface WorkspaceOnboardingData {
  departments: NewDepartment[];
}


export interface DepartmentOnboardingData {
  taskTypes: NewTaskType[];
  tags?: NewTag[];
}