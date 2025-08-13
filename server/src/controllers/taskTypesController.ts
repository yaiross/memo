import * as ObjectHelpers from '@/utils/object-helpers';
import { TaskType } from "@/db/models/task-type-model";
import { Request } from 'express';
import { InsertTaskTypeSchema, TaskTypeSchema } from "@/generics/classes/schemas/task-type-schemas";
import { Route } from "@/controllers/utils/route";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions } from "@/generics/enums/api-filter-enums";

export const listTaskTypes = Route(async (req: Request) => {
  let apiFilter: APIFilter = req.query;
  if (ObjectHelpers.isEmpty(apiFilter)) {
    apiFilter = {
      filters: [{
        column: 'department_id',
        value: req.deps.department.id,
        action: FilterActions.EQUALS,
      }]
    };
  }
  return await TaskType.list<TaskType>(req.db, apiFilter);
}, TaskTypeSchema);

export const getTaskType = Route(async (req: Request) => {
  return req.deps.taskType;
}, TaskTypeSchema);

export const createTaskType = Route(async (req: Request) => {
  const newTaskType = new InsertTaskTypeSchema({
    departmentId: req.deps.department.id,
    title: req.body.title,
    tagIds: req.body.tagIds
  });
  return await TaskType.create<TaskType>(req.db, newTaskType);
}, TaskTypeSchema);

export const updateTaskType = Route(async (req: Request) => {
  const taskType: TaskType = req.deps.taskType;
  const updated = await taskType.update<TaskType>(req.db, req.body);
  return updated;
}, TaskTypeSchema);

export const deleteTaskType = Route(async (req: Request) => {
  const taskType: TaskType = req.deps.taskType;
  await taskType.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);