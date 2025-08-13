import { TaskStatuses } from "generics/enums/status-enums";

export interface NewTicket {
  workspaceId?: number;
  departmentId?: number;
  contactPhone?: string;
  contactName?: string;
  description: string;
}

export interface Ticket {
  id: number;
  userId: number;
  workspaceId: number;
  departmentId: number;
  contactPhone: string;
  contactName: string;
  description: string;
  status: TaskStatuses;
  createdAt: Date;
}

export interface UpdateTicket {
  status: TaskStatuses;
}