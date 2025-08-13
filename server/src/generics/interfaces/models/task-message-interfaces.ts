export interface NewTaskMessage {
  senderId: number;
  taskId: number;
  title: string;
  content: string;
}