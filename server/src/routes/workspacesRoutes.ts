import * as Deps from '@/routes/dependencies/dependencies';
import * as Controller from '@/controllers/workspacesController';
import * as DepartmentsController from '@/controllers/departmentsController';
import { Router } from 'express';
import workspaceOnboardingRouter from "@/routes/workspaceOnboardingRoutes";
import workspaceGuard from "@/middleware/workspaceGuard";
import departmentsRouter from "@/routes/departmentsRoutes";
import permissionValidator from "@/middleware/permissionValidator";
import workspaceNotificationsRouter from "@/routes/workspaceNotificationsRoutes";
import workspaceAdminGuard from "@/middleware/workspaceAdminGuard";
import adminGuard from "@/middleware/adminGuard";

export const workspacesRouter = Router();
export const userWorkspacesRouter = Router();

workspacesRouter.get('', adminGuard, Controller.listWorkspaces);
// workspacesRouter.post('', Controller.createWorkspace);
workspacesRouter.get('/:workspaceId', workspaceGuard, Deps.depWorkspace, Controller.getWorkspace);
workspacesRouter.put('/:workspaceId', workspaceGuard, workspaceAdminGuard, Deps.depWorkspace, Controller.updateWorkspace);
// workspacesRouter.delete('/:workspaceId', workspaceGuard, workspaceAdminGuard, Deps.depWorkspace, Controller.deleteWorkspace);

workspacesRouter.get('/:workspaceId/workspace-users', workspaceGuard, Deps.depWorkspace, Controller.listWorkspaceUsers);
workspacesRouter.post('/:workspaceId/workspace-users', workspaceGuard, workspaceAdminGuard, Deps.depWorkspace, permissionValidator, Controller.assignWorkspaceUser);
workspacesRouter.post('/:workspaceId/department-users', workspaceGuard, Deps.depWorkspace, permissionValidator, DepartmentsController.assignDepartmentUser);
workspacesRouter.get('/:workspaceId/workspace-users/:userId', workspaceGuard, Deps.depWorkspaceUser, Controller.getWorkspaceUser);
workspacesRouter.put('/:workspaceId/workspace-users/:userId', workspaceGuard, workspaceAdminGuard, Deps.depWorkspaceUser, Controller.updateWorkspaceUser);
workspacesRouter.delete('/:workspaceId/workspace-users/:userId', workspaceGuard, workspaceAdminGuard, Deps.depWorkspaceUser, Controller.deleteWorkspaceUser);

userWorkspacesRouter.get('', Controller.listUserWorkspaces);
userWorkspacesRouter.get('/:workspaceId', workspaceGuard, Deps.depUserWorkspace, Controller.getUserWorkspace);

workspacesRouter.post('/contact', Controller.createTicket);

const innerRouter = Router();
workspacesRouter.use('/:workspaceId', workspaceGuard, Deps.depWorkspace, innerRouter);

innerRouter.use('/onboarding', workspaceOnboardingRouter);
innerRouter.use('/notifications', workspaceNotificationsRouter);
innerRouter.use('/departments', departmentsRouter);