import PriorityHigh from "components/general/Priority/PriorityHigh/PriorityHigh";
import PriorityHighest from "components/general/Priority/PriorityHighest/PriorityHighest";
import PriorityLow from "components/general/Priority/PriorityLow/PriorityLow";
import PriorityMedium from "components/general/Priority/PriorityMedium/PriorityMedium";
import { TaskPriorities } from "generics/enums/task-enums";
import { TaskLocations } from "generics/enums/task-enums";
import { ReactNode } from "react";

export const TASK_LOCATIONS: Record<TaskLocations, string> = {
  [TaskLocations.BOARD]: 'לוח',
  [TaskLocations.BACKLOG]: 'עתידי',
  [TaskLocations.ARCHIVE]: 'ארכיון'
};

export const TASK_PRIORITIES: Record<TaskPriorities, number> = {
  [TaskPriorities.LOW]: 1,
  [TaskPriorities.MEDIUM]: 2,
  [TaskPriorities.HIGH]: 3,
  [TaskPriorities.HIGHEST]: 4
};

export const TASK_PRIORITY: Record<number, ReactNode> = {
  1: <PriorityLow />,
  2: <PriorityMedium />,
  3: <PriorityHigh />,
  4: <PriorityHighest />
};