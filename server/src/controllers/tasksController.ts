import * as Consts from '@/utils/consts';
import { Task } from "@/db/models/task-model";
import { TaskMessage } from "@/db/models/task-message-model";
import { Request, Response } from 'express';
import { InsertTaskSchema, TaskSchema, UpdateTaskSchema } from "@/generics/classes/schemas/task-schemas";
import { InsertTaskMessageSchema, TaskMessageSchema } from "@/generics/classes/schemas/task-message-schemas";
import { Route } from "@/controllers/utils/route";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter, Filter } from "@/generics/interfaces/api-filter-interfaces";
import { TaskMeta } from "@/generics/interfaces/models/task-interfaces";
import { InsertNotificationSchema } from "@/generics/classes/schemas/notification-schemas";
import { Notification } from "@/db/models/notification-model";

export const listTasks = Route(async (req: Request) => {
  const apiFilter: APIFilter = {
    filters: [{
      column: 'department_id',
      value: req.deps.department.id,
      action: FilterActions.EQUALS,
    }]
  };

  if (req.query) {
    ((req.query as any).filters as Filter[]).forEach((filter: Filter) => (apiFilter.filters as Filter[]).push(filter));
  }

  return await Task.list<Task>(req.db, apiFilter);
}, TaskSchema);

export const getTask = Route(async (req: Request) => {
  return req.deps.task;
}, TaskSchema);

export const createTask = Route(async (req: Request) => {
  const newTask = new InsertTaskSchema({
    title: req.body.title,
    ownerId: req.sender.mi,
    departmentId: req.deps.department.id,
    taskTypeId: req.body.taskTypeId,
    tagIds: req.body.tagIds,
    assigneeId: req.body.assigneeId,
    description: req.body.description,
    location: req.body.location,
    priority: req.body.priority,
    dueDate: req.body.dueDate
  });
  const task: Task = await Task.create<Task>(req.db, newTask);

  // Handle notification
  let notificationDescription: string = '';
  if (req.body.assigneeId) {
    notificationDescription = Consts.userTaskCreateNotification(`${req.sender.firstName} ${req.sender.lastName}`, req.body.title);
  } else {
    notificationDescription = Consts.departmentTaskCreateNotification(`${req.sender.firstName} ${req.sender.lastName}`, req.body.title);
  }

  const newNotification = new InsertNotificationSchema({
    workspaceId: req.deps.workspace.id,
    departmentId: req.deps.department.id,
    userId: req.body.assigneeId,
    description: notificationDescription,
    seen: false,
    endpoint: `workspaces/${req.deps.workspace.id}/departments/${req.deps.department.id}/tasks/${task.id}`
  });
  await Notification.create<Notification>(req.db, newNotification);

  return task;
}, TaskSchema);

export const updateTask = Route(async (req: Request) => {
  const task: Task = req.deps.task;
  return await task.update<Task>(req.db, req.body);
}, TaskSchema);

export const deleteTask = Route(async (req: Request) => {
  const task: Task = req.deps.task;

  // Delete all of the task's messages
  const messagesQuery: APIFilter = {
    filters: [{
      column: 'task_id',
      value: task.id,
      action: FilterActions.EQUALS
    }]
  };
  const taskMessages: TaskMessage[] = await TaskMessage.list(req.db, messagesQuery);
  await Promise.all(taskMessages.map(async (taskMessage: TaskMessage) => await taskMessage.delete(req.db)));

  // Delete the task
  await task.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);

// TASK-MESSAGES
export const listTaskMessages = Route(async (req: Request) => {
  const apiFilter: APIFilter = {
    filters: [{
      column: 'task_id',
      action: FilterActions.EQUALS,
      value: req.deps.task.id
    }]
  };
  return await TaskMessage.list<TaskMessage>(req.db, apiFilter);
}, TaskMessageSchema);

export const createTaskMessage = Route(async (req: Request) => {
  // Create message
  const newMessage = new InsertTaskMessageSchema({
    senderId: req.sender.mi,
    taskId: req.deps.task.id,
    content: req.body.content
  });
  const createdMessage: TaskMessage = await TaskMessage.create<TaskMessage>(req.db, newMessage);

  // Handle notification
  const senderId: number = req.sender.mi;
  let recipientId: number = req.sender.mi === req.deps.task.ownerId ? req.deps.task.assigneeId : req.deps.task.ownerId;
  if (senderId !== recipientId) {
    const notificationDescription: string = Consts.messageCreateNotification(`${req.sender.firstName} ${req.sender.lastName}`);
    const newNotification = new InsertNotificationSchema({
      workspaceId: req.deps.workspace.id,
      departmentId: req.deps.department.id,
      userId: recipientId,
      description: notificationDescription,
      seen: false,
      endpoint: `workspaces/${req.deps.workspace.id}/departments/${req.deps.department.id}/tasks/${req.deps.task.id}`
    });
    await Notification.create<Notification>(req.db, newNotification);
  }

  // Handle update message count
  const task: Task | undefined = await Task.find<Task>(req.db, req.deps.task.id);
  if (task) {
    let taskMetaUpdate: TaskMeta = { ...task.meta };
    if (req.sender.mi === task.ownerId) {
      taskMetaUpdate.ownerMessageCount++;
      taskMetaUpdate.assigneeMessageCount = 0;
    } else {
      taskMetaUpdate.assigneeMessageCount++;
      taskMetaUpdate.ownerMessageCount = 0;
    }

    const taskUpdate = new UpdateTaskSchema({ ...task, meta: taskMetaUpdate });
    await task.update<Task>(req.db, taskUpdate);
  }

  return createdMessage;
}, TaskMessageSchema);

// FILES
export const uploadFile = Route(async (req: any) => {
  if (req.files) {
    const task: Task = req.deps.task;
    const existingFileNames: string[] | null = task.files;
    const newFileNames: string[] = req.files.map((file: Express.Multer.File) => file.filename);
    let allFileNames: string[] = [...newFileNames];

    if (existingFileNames) {
      allFileNames = [...newFileNames, ...existingFileNames];
    }

    const updateTask = new UpdateTaskSchema({ ...task, files: allFileNames });
    return await task.update<Task>(req.db, updateTask);
  }
}, TaskSchema);