import { TaskStatuses } from "generics/enums/status-enums";

export const TASK_STATUSES: Record<TaskStatuses, string> = {
  [TaskStatuses.FINISHED]: 'הושלם',
  [TaskStatuses.ONGOING]: 'בטיפול',
  [TaskStatuses.VOID]: 'נדחה',
  [TaskStatuses.OPEN]: 'פתוח',
  [TaskStatuses.CLOSED]: 'סגור',
};

export const STATUS_COLORS: Record<string, string> = {
  [TaskStatuses.FINISHED]: 'rgb(0, 171, 120)',
  [TaskStatuses.ONGOING]: 'rgba(240, 133, 55)',
  [TaskStatuses.VOID]: 'rgba(255, 215, 0)',
  [TaskStatuses.OPEN]: 'rgba(0, 172, 237)',
  [TaskStatuses.CLOSED]: 'rgba(209, 41, 52)',
};