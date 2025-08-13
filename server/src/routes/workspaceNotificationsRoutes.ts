import * as Controller from '@/controllers/notificationsController';
import * as Deps from '@/routes/dependencies/dependencies';
import { Router } from 'express';

const workspaceNotificationsRouter = Router();

workspaceNotificationsRouter.get('', Controller.listNotifications);
workspaceNotificationsRouter.get('/:notificationId', Deps.depNotification, Controller.getNotification);
workspaceNotificationsRouter.put('/:notificationId', Deps.depNotification, Controller.updateNotification);
workspaceNotificationsRouter.delete('/:notificationId', Deps.depNotification, Controller.deleteNotification);

export default workspaceNotificationsRouter;