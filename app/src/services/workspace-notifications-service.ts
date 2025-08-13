import { APIFilter, Response } from "generics/interfaces/api";
import { API } from "services/utils/api";
import { Notification } from "generics/interfaces/models/notification";
import qs from "qs";

export async function listNotifications(workspaceId: number, filter?: APIFilter): Promise<Response<Notification[]>> {
  const queryParams: string = qs.stringify(filter);
  return await API.get(`workspaces/${workspaceId}/notifications?${queryParams}`);
}

export async function getNotification(workspaceId: number, notificationId: number): Promise<Response<Notification>> {
  return await API.get(`workspaces/${workspaceId}/notifications/${notificationId}`);
}

export async function updateNotification(workspaceId: number, notificationId: number): Promise<Response<Notification>> {
  return await API.put(`workspaces/${workspaceId}/notifications/${notificationId}`);
}

export async function deleteNotification(workspaceId: number, notificationId: number): Promise<Response> {
  return await API.delete(`workspaces/${workspaceId}/notifications/${notificationId}`);
}