import { APIFilter, Response } from "generics/interfaces/api";
import { NewWorkspace, UpdateWorkspace, UserWorkspace, Workspace } from "generics/interfaces/models/workspace";
import { UpdateWorkspaceUser, WorkspaceUser } from "generics/interfaces/models/workspaceUser";
import { API } from "services/utils/api";
import { NewTicket, Ticket } from "generics/interfaces/models/ticket";
import { WorkspacePermissionData } from "generics/interfaces/permissions";
import qs from "qs";

export async function listWorkspaces(filter?: APIFilter): Promise<Response<Workspace[]>> { // Admin route
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces?${queryParams}`);
}

export async function listUserWorkspaces(filter?: APIFilter): Promise<Response<UserWorkspace[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`user-workspaces?${queryParams}`);
}

export async function getWorkspace(workspaceId: number): Promise<Response<Workspace>> { //Admin route
  return await API.get(`workspaces/${workspaceId}`);
}

export async function getUserWorkspace(workspaceId: number): Promise<Response<UserWorkspace>> {
  return await API.get(`user-workspaces/${workspaceId}`);
}

export async function createWorkspace(data: NewWorkspace): Promise<Response<Workspace>> {
  return await API.post("workspaces", data);
}

export async function updateWorkspace(workspaceId: number, data: Partial<UpdateWorkspace>): Promise<Response<Workspace>> {
  return await API.put(`workspaces/${workspaceId}`, data);
}

export async function deleteWorkspace(workspaceId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}`);
}

// Workspace Users
export async function listWorkspaceUsers(workspaceId: number, filter: APIFilter): Promise<Response<WorkspaceUser[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/workspace-users?${queryParams}`);
}

export async function getWorkspaceUser(workspaceId: number, userId: number): Promise<Response<WorkspaceUser>> {
  return await API.get(`workspaces/${workspaceId}/workspace-users/${userId}`);
}

export async function assignWorkspaceUser(workspaceId: number, data: WorkspacePermissionData[]): Promise<Response<WorkspaceUser>> {
  return await API.post(`workspaces/${workspaceId}/workspace-users`, data);
}

export async function updateWorkspaceUser(workspaceId: number, userId: number, data: UpdateWorkspaceUser): Promise<Response<WorkspaceUser>> {
  return await API.put(`workspaces/${workspaceId}/workspace-users/${userId}`, data);
}

export async function deleteWorkspaceUser(workspaceId: number, userId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/workspace-users/${userId}`);
}

// Contact
export async function createTicket(workspaceId: number, data: NewTicket): Promise<Response<Ticket>> {
  return await API.post(`workspaces/${workspaceId}/contact`, data);
}