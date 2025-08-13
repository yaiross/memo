import * as Controller from '@/controllers/taskTypesController';
import * as Deps from '@/routes/dependencies/dependencies';
import departmentAdminGuard from "@/middleware/departmentAdminGuard";
import { Router } from 'express';

const taskTypesRouter = Router();

taskTypesRouter.get('', Controller.listTaskTypes);
taskTypesRouter.post('', departmentAdminGuard, Controller.createTaskType);
taskTypesRouter.get('/:taskTypeId', Deps.depTaskType, Controller.getTaskType);
taskTypesRouter.put('/:taskTypeId', departmentAdminGuard, Deps.depTaskType, Controller.updateTaskType);
taskTypesRouter.delete('/:taskTypeId', departmentAdminGuard, Deps.depTaskType, Controller.deleteTaskType);

export default taskTypesRouter;