export interface Onboarding {
  complete: boolean;
}

export interface OnboardingDepartment {
  title: string;
}

export interface OnboardingTag {
  title: string;
}

export interface OnboardingTaskType {
  title: string;
}

export interface WorkspaceOnboardingData {
  departments: OnboardingDepartment[];
}

export interface DepartmentOnboardingData {
  taskTypes: OnboardingTaskType[];
  tags: OnboardingTag[];
}