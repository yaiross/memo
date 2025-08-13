import { APIFilter, Response } from "generics/interfaces/api";
import { API } from "services/utils/api";
import { Notification } from "generics/interfaces/models/notification";
import qs from "qs";

export async function listNotifications(workspaceId: number, departmentId: number, filter?: APIFilter): Promise<Response<Notification[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/notifications?${queryParams}`);
}

export async function getNotification(workspaceId: number, departmentId: number, notificationId: number): Promise<Response<Notification>> {
  return await API.get(`workspaces/${workspaceId}/departments/${departmentId}/notifications/${notificationId}`);
}

export async function updateNotification(workspaceId: number, departmentId: number, notificationId: number): Promise<Response<Notification>> {
  return await API.put(`workspaces/${workspaceId}/departments/${departmentId}/notifications/${notificationId}`);
}

export async function deleteNotification(workspaceId: number, departmentId: number, notificationId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/departments/${departmentId}/notifications/${notificationId}`);
}