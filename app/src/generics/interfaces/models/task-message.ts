import { User } from "generics/interfaces/models/user";

export interface NewTaskMessage {
  content: string;
}

export interface TaskMessage {
  id: number;
  title: string;
  sender: User;
  taskId: number;
  content: string;
  createdAt: Date;
}