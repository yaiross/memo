import { APIFilter, Response } from "generics/interfaces/api";
import { NewTaskType, TaskType, UpdateTaskType } from "generics/interfaces/models/task-type";
import { API } from "services/utils/api";
import qs from "qs";

export async function listTaskTypes(workspaceId: number, departmentId: number, filter?: APIFilter): Promise<Response<TaskType[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/task-types?${queryParams}`);
}

export async function getTaskType(workspaceId: number, departmentId: number, taskTypeId: number): Promise<Response<TaskType>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/task-types/${taskTypeId}`);
}

export async function createTaskType(workspaceId: number, departmentId: number, data: NewTaskType): Promise<Response<TaskType>> {
  return await API.post(`workspaces/${workspaceId}/departments/${departmentId}/task-types`, data);
}

export async function updateTaskType(workspaceId: number, departmentId: number, taskTypeId: number, data: UpdateTaskType): Promise<Response<TaskType>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}/task-types/${taskTypeId}`, data);
}

export async function deleteTaskType(workspaceId: number, departmentId: number, taskTypeId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}/task-types/${taskTypeId}`);
}