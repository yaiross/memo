import * as Controller from '@/controllers/tasksController';
import * as Deps from '@/routes/dependencies/dependencies';
import departmentWriteGuard from "@/middleware/departmentWriteGuard";
import messageGuard from "@/middleware/messageGuard";
import taskValidator from "@/middleware/taskValidator";
import { Router } from 'express';
import { MAX_UPLOAD_FILES, upload } from "@/middleware/multer";

const tasksRouter = Router();

tasksRouter.get('', Controller.listTasks);
tasksRouter.post('', departmentWriteGuard, taskValidator, Controller.createTask);
tasksRouter.get('/:taskId', Deps.depTask, Controller.getTask);
tasksRouter.put('/:taskId', departmentWriteGuard, Deps.depTask, Controller.updateTask);
tasksRouter.delete('/:taskId', departmentWriteGuard, Deps.depTask, Controller.deleteTask);

tasksRouter.get('/:taskId/messages', Deps.depTask, Controller.listTaskMessages);
tasksRouter.post('/:taskId/messages', departmentWriteGuard, Deps.depTask, messageGuard, Controller.createTaskMessage);

// tasksRouter.get('/:taskId/download', Deps.depTask, Controller.downloadFile);
tasksRouter.post('/:taskId/upload', Deps.depTask, upload.array("files", MAX_UPLOAD_FILES), Controller.uploadFile);

export default tasksRouter;