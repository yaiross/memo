import { Response } from "generics/interfaces/api";
import { DepartmentOnboardingData, WorkspaceOnboardingData } from "generics/interfaces/onboarding";
import { API } from "services/utils/api";

export async function completeWorkspaceOnboarding(workspaceId: number, data: WorkspaceOnboardingData): Promise<Response> {
  return await API.post(`workspaces/${workspaceId}/onboarding/complete`, data);
}

export async function completeDepartmentOnboarding(workspaceId: number, departmentId: number, data: DepartmentOnboardingData): Promise<Response> {
  return await API.post(`workspaces/${workspaceId}/departments/${departmentId}/onboarding/complete`, data);
}