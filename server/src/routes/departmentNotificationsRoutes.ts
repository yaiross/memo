import * as Controller from '@/controllers/notificationsController';
import * as Deps from '@/routes/dependencies/dependencies';
import { Router } from 'express';

const departmentNotificationsRouter = Router();

departmentNotificationsRouter.get('', Controller.listNotifications);
departmentNotificationsRouter.get('/:notificationId', Deps.depNotification, Controller.getNotification);
departmentNotificationsRouter.put('/:notificationId', Deps.depNotification, Controller.updateNotification);
departmentNotificationsRouter.delete('/:notificationId', Deps.depNotification, Controller.deleteNotification);

export default departmentNotificationsRouter;