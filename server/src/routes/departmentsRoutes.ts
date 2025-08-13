import * as Controller from '@/controllers/departmentsController';
import * as Deps from '@/routes/dependencies/dependencies';
import taskTypesRouter from "@/routes/taskTypesRoutes";
import tagsRouter from "@/routes/tagsRoutes";
import { Router } from 'express';
import tasksRouter from "@/routes/tasksRoutes";
import departmentOnboardingRouter from "@/routes/departmentOnboardingRoutes";
import departmentGuard from "@/middleware/departmentGuard";
import departmentNotificationsRouter from "@/routes/departmentNotificationsRoutes";
import departmentAdminGuard from "@/middleware/departmentAdminGuard";
import workspaceWriteGuard from "@/middleware/workspaceWriteGuard";
import workspaceAdminGuard from "@/middleware/workspaceAdminGuard";

const departmentsRouter = Router();

departmentsRouter.get('', Controller.listDepartments);
departmentsRouter.post('', workspaceWriteGuard, Controller.createDepartment);
departmentsRouter.get('/:departmentId', departmentGuard, Deps.depDepartment, Controller.getDepartment);
departmentsRouter.put('/:departmentId', departmentGuard, workspaceWriteGuard, Deps.depDepartment, Controller.updateDepartment);
departmentsRouter.delete('/:departmentId', departmentGuard, workspaceAdminGuard, Deps.depDepartment, Controller.deleteDepartment);

departmentsRouter.get('/:departmentId/department-users', Deps.depDepartment, Controller.listDepartmentUsers);
departmentsRouter.get('/:departmentId/department-users/:userId', Deps.depDepartmentUser, Controller.getDepartmentUser);
departmentsRouter.put('/:departmentId/department-users/:userId', departmentGuard, departmentAdminGuard, Deps.depDepartmentUser, Controller.updateDepartmentUser);
departmentsRouter.delete('/:departmentId/department-users/:userId', departmentGuard, departmentAdminGuard, Deps.depDepartmentUser, Controller.deleteDepartmentUser);

const innerRouter = Router();
departmentsRouter.use('/:departmentId', Deps.depDepartment, innerRouter);

innerRouter.use('/onboarding', departmentOnboardingRouter);
innerRouter.use('/tasks', tasksRouter);
innerRouter.use('/task-types', taskTypesRouter);
innerRouter.use('/tags', tagsRouter);
innerRouter.use('/notifications', departmentNotificationsRouter);

export default departmentsRouter;