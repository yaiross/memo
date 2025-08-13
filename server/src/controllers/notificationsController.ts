import { Request } from 'express';
import { Route } from "@/controllers/utils/route";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { Notification } from "@/db/models/notification-model";
import { NotificationSchema, UpdateNotificationSchema } from "@/generics/classes/schemas/notification-schemas";

export const listNotifications = Route(async (req: Request) => {
  let apiFilter: APIFilter = {};
  const workspaceId: number | undefined = req.deps?.workspace?.id;
  const departmentId: number | undefined = req.deps?.department?.id;

  if (workspaceId && !departmentId) {
    apiFilter = {
      filters: [{
        column: 'workspace_id',
        value: req.deps.workspace.id,
        action: FilterActions.EQUALS,
      },
      {
        column: 'department_id',
        value: null,
        action: FilterActions.EQUALS,
      }]
    };
  } else {
    apiFilter = {
      filters: [{
        column: 'department_id',
        value: req.deps.department.id,
        action: FilterActions.EQUALS,
      }]
    };
  }

  return await Notification.list<Notification>(req.db, apiFilter);
}, NotificationSchema);

export const getNotification = Route(async (req: Request) => {
  return req.deps.notification;
}, NotificationSchema);

export const updateNotification = Route(async (req: Request) => {
  const notification: Notification = req.deps.notification;
  const updateNotification = new UpdateNotificationSchema();
  return await notification.update<Notification>(req.db, updateNotification);
}, NotificationSchema);

export const deleteNotification = Route(async (req: Request) => {
  const notification: Notification = req.deps.notification;
  await notification.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);