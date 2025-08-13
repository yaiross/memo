import { APIFilter, Response } from "generics/interfaces/api";
import { NewTag, Tag, UpdateTag } from "generics/interfaces/models/tag";
import { API } from "services/utils/api";
import qs from "qs";

export async function listTags(workspaceId: number, departmentId: number, filter?: APIFilter): Promise<Response<Tag[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/tags?${queryParams}`);
}

export async function getTag(workspaceId: number, departmentId: number, tagId: number): Promise<Response<Tag>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/tags/${tagId}`);
}

export async function createTag(workspaceId: number, departmentId: number, data: NewTag): Promise<Response<Tag>> {
  return await API.post(`workspaces/${workspaceId}/departments/${departmentId}/tags`, data);
}

export async function updateTag(workspaceId: number, departmentId: number, tagId: number, data: UpdateTag): Promise<Response<Tag>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}/tags/${tagId}`, data);
}

export async function deleteTag(workspaceId: number, departmentId: number, tagId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}/tags/${tagId}`);
}