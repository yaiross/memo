import { APIFilter, Response } from "generics/interfaces/api";
import { API, APIForm } from "services/utils/api";
import { NewTask, Task, UpdateTask } from "generics/interfaces/models/task";
import { NewTaskMessage, TaskMessage } from "generics/interfaces/models/task-message";
import qs from "qs";

export async function listTasks(workspaceId: number, departmentId: number, filter?: APIFilter): Promise<Response<Task[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/tasks?${queryParams}`);
}

export async function getTask(workspaceId: number, departmentId: number, taskId: number): Promise<Response<Task>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}`);
}

export async function createTask(workspaceId: number, departmentId: number, data: NewTask): Promise<Response<Task>> {
  return await API.post(`workspaces/${workspaceId}/departments/${departmentId}/tasks`, data);
}

export async function updateTask(workspaceId: number, departmentId: number, taskId: number, data: UpdateTask): Promise<Response<Task>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}`, data);
}

export async function deleteTask(workspaceId: number, departmentId: number, taskId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}`);
}

// Task Messages
export async function listTaskMessages(workspaceId: number, departmentId: number, taskId: number): Promise<Response<TaskMessage[]>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}/messages`);
}

export async function createTaskMessage(workspaceId: number, departmentId: number, taskId: number, data: NewTaskMessage): Promise<Response<TaskMessage>> {
  return await API.post(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}/messages`, data);
}

// Files
// TODO: Implement server-side file download
// export async function downloadFile(workspaceId: number, departmentId: number, taskId: number): Promise<any> {
//   return await APIForm.get(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}/download`);
// }

export async function uploadFile(workspaceId: number, departmentId: number, taskId: number, formData: FormData): Promise<Response<void>> {
  return await APIForm.post(`workspaces/${workspaceId}/departments/${departmentId}/tasks/${taskId}/upload`, formData);
}