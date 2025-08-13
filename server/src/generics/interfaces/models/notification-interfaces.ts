export interface NewNotification {
  workspaceId: number;
  departmentId?: number;
  userId?: number;
  description: string;
  seen: boolean;
  endpoint?: string;
}

export interface UpdateNotification {
  seen: boolean;
}