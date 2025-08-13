import { APIFilter, Response } from "generics/interfaces/api";
import { Department, NewDepartment, UpdateDepartment } from "generics/interfaces/models/department";
import { API } from "services/utils/api";
import { DepartmentUser, UpdateDepartmentUser } from "generics/interfaces/models/departmentUser";
import { DepartmentPermissionData } from "generics/interfaces/permissions";
import qs from "qs";

export async function listDepartments(workspaceId: number, filter?: APIFilter): Promise<Response<Department[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments?${queryParams}`);
}

export async function getDepartment(workspaceId: number, departmentId: number): Promise<Response<Department>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}`);
}

export async function createDepartment(workspaceId: number, data: NewDepartment): Promise<Response<Department>> {
  return await API.post(`workspaces/${workspaceId}/departments`, data);
}

export async function updateDepartment(workspaceId: number, departmentId: number, data: UpdateDepartment): Promise<Response<Department>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}`, data);
}

export async function deleteDepartment(workspaceId: number, departmentId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}`);
}

// Department Users
export async function listDepartmentUsers(workspaceId: number, departmentId: number, filter?: APIFilter): Promise<Response<DepartmentUser[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/department-users?${queryParams}`);
}

export async function getDepartmentUser(workspaceId: number, departmentId: number, userId: number): Promise<Response<DepartmentUser>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/department-users/${userId}`);
}

export async function assignDepartmentUser(workspaceId: number, data: DepartmentPermissionData[]): Promise<Response<DepartmentUser>> {
  return await API.post(`workspaces/${workspaceId}/department-users`, data);
}

export async function updateDepartmentUser(workspaceId: number, departmentId: number, userId: number, data: UpdateDepartmentUser): Promise<Response<DepartmentUser>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}/department-users/${userId}`, data);
}

export async function deleteDepartmentUser(workspaceId: number, departmentId: number, userId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}/department-users/${userId}`);
}