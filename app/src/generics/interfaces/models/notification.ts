export interface Notification {
  id: number;
  workspaceId: number;
  departmentId?: number;
  userId?: number;
  description: string;
  seen: boolean;
  endpoint?: string;
  createdAt: Date;
}

export interface NotificationData {
  notifications: Notification[];
  notificationCount: number;
  notificationUnseenCount: number;
}