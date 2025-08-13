import * as ObjectHelpers from '@/utils/object-helpers';
import * as Consts from '@/utils/consts';
import { Request } from 'express';
import { Department } from "@/db/models/department-model";
import { DepartmentSchema, InsertDepartmentSchema } from "@/generics/classes/schemas/department-schemas";
import { DepartmentUserSchema, InsertDepartmentUserSchema } from "@/generics/classes/schemas/department-user-schemas";
import { DepartmentUser } from "@/db/models/department-user-model";
import { Route } from "@/controllers/utils/route";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { Permissions } from "@/generics/enums/permission-enums";
import { ArgumentsError } from "@/errors/errors";
import { WorkspaceUser } from "@/db/models/workspace-user-model";
import { InsertWorkspaceUserSchema } from "@/generics/classes/schemas/workspace-user-schemas";
import { User } from "@/db/models/user-model";
import { InsertUserSchema, UserMetaSchema } from "@/generics/classes/schemas/user-schemas";
import { Soldier } from "@/services/ArmyData/interfaces";
import ArmyData from "@/services/ArmyData/army-data";
import { DepartmentPermissionData } from "@/generics/interfaces/permission-interfaces";
import { InsertNotificationSchema } from "@/generics/classes/schemas/notification-schemas";
import { Notification } from "@/db/models/notification-model";
import { Task } from "@/db/models/task-model";
import { TaskMessage } from "@/db/models/task-message-model";
import { TaskType } from "@/db/models/task-type-model";
import { Tag } from "@/db/models/tag-model";

export const listDepartments = Route(async (req: Request) => {
  let apiFilter: APIFilter = req.query;
  if (ObjectHelpers.isEmpty(apiFilter)) {
    apiFilter = {
      filters: [{
        column: 'workspace_id',
        value: req.deps.workspace.id,
        action: FilterActions.EQUALS
      }]
    };
  }
  return await Department.list<Department>(req.db, apiFilter);
}, DepartmentSchema);

export const getDepartment = Route(async (req: Request) => {
  return req.deps.department;
}, DepartmentSchema);

export const createDepartment = Route(async (req: Request) => {
  const newDepartment = new InsertDepartmentSchema({
    ownerId: req.sender.mi,
    workspaceId: req.deps.workspace.id,
    title: req.body.title
  });
  const createdDepartment = await Department.create<Department>(req.db, newDepartment);

  const newDepartmentUser = new InsertDepartmentUserSchema({
    userId: req.sender.mi,
    workspaceId: req.deps.workspace.id,
    departmentId: createdDepartment.id,
    permissionLevel: Permissions.ADMIN
  });
  await DepartmentUser.create<DepartmentUser>(req.db, newDepartmentUser);
  return createdDepartment;
}, DepartmentSchema, HTTPStatuses.HTTP_201_CREATED);

export const updateDepartment = Route(async (req: Request) => {
  const department: Department = req.deps.department;
  return await department.update<Department>(req.db, req.body);
}, DepartmentSchema);

export const deleteDepartment = Route(async (req: Request) => {
  const department: Department = req.deps.department;

  // Delete all of the department's department-users 
  const departmentUserQuery: APIFilter = {
    filters: [{
      column: 'department_id',
      value: department.id,
      action: FilterActions.EQUALS
    }]
  };
  const departmentUsers: DepartmentUser[] = await DepartmentUser.list<DepartmentUser>(req.db, departmentUserQuery);
  await Promise.all(departmentUsers.map(async (departmentUser: DepartmentUser) => await departmentUser.delete(req.db)));

  // Delete all of the department's tasks and task-messages
  const tasksQuery: APIFilter = {
    filters: [{
      column: 'department_id',
      value: department.id,
      action: FilterActions.EQUALS
    }]
  };
  const departmentTasks: Task[] = await Task.list(req.db, tasksQuery);
  await Promise.all(departmentTasks.map(async (task: Task) => {
    const messagesQuery: APIFilter = {
      filters: [{
        column: 'task_id',
        value: task.id,
        action: FilterActions.EQUALS
      }]
    };
    const taskMessages: TaskMessage[] = await TaskMessage.list(req.db, messagesQuery);
    await Promise.all(taskMessages.map(async (taskMessage: TaskMessage) => await taskMessage.delete(req.db)));
    await task.delete(req.db);
  }));

  // Delete all of the department's task-types
  const taskTypesQuery: APIFilter = {
    filters: [{
      column: 'department_id',
      value: department.id,
      action: FilterActions.EQUALS
    }]
  };
  const departmentTaskTypes: TaskType[] = await TaskType.list(req.db, taskTypesQuery);
  await Promise.all(departmentTaskTypes.map(async (taskType: TaskType) => await taskType.delete(req.db)));

  // Delete all of the department's tags
  const tagsQuery: APIFilter = {
    filters: [{
      column: 'department_id',
      value: department.id,
      action: FilterActions.EQUALS
    }]
  };
  const departmentTags: Tag[] = await Tag.list(req.db, tagsQuery);
  await Promise.all(departmentTags.map(async (tag: Tag) => await tag.delete(req.db)));

  // Delete all of the department's notifications
  const notificationsQuery: APIFilter = {
    filters: [{
      column: 'department_id',
      value: department.id,
      action: FilterActions.EQUALS
    }]
  };
  const departmentNotifications: Notification[] = await Notification.list(req.db, notificationsQuery);
  await Promise.all(departmentNotifications.map(async (notification: Notification) => await notification.delete(req.db)));

  // Delete the department
  await department.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);

// Department Users
export const listDepartmentUsers = Route(async (req: Request) => {
  const queryFilter: APIFilter = req.query;
  const baseApiFilter: APIFilter = {
    filters: [{
      column: 'workspace_id',
      value: req.deps.workspace.id,
      action: FilterActions.EQUALS,
    },
    {
      column: 'department_id',
      value: req.deps.department.id,
      action: FilterActions.EQUALS,
    }]
  };
  const apiFilter: APIFilter = {
    ...queryFilter,
    filters: [...baseApiFilter.filters ?? [], ...queryFilter.filters ?? []]
  };
  return await DepartmentUser.list<DepartmentUser>(req.db, apiFilter);
}, DepartmentUserSchema);

export const getDepartmentUser = Route(async (req: Request) => {
  return req.deps.departmentUser;
}, DepartmentUserSchema);

export const assignDepartmentUser = Route(async (req: Request) => {
  const data: DepartmentPermissionData[] = req.body;

  return await Promise.all(data.map(async (datum: DepartmentPermissionData) => {
    const mi: number = datum.userId;
    let user: User | undefined = await User.find<User>(req.db, mi);

    const soldier: Soldier | undefined = await ArmyData.getSoldier(mi);
    if (!user) {
      if (!soldier) throw new ArgumentsError('Unable to find soldier data');
      const newUser = new InsertUserSchema({
        mi: mi,
        firstName: soldier.firstName,
        lastName: soldier.lastName,
        meta: new UserMetaSchema({
          defaultWorkspaceId: req.deps.workspace.id,
          defaultDepartmentId: datum.departmentId
        })
      });
      user = await User.create<User>(req.db, newUser);
    }

    const workspaceUserQuery: APIFilter = {
      filters: [{
        column: 'user_id',
        value: user.mi,
        action: FilterActions.EQUALS
      },
      {
        column: 'workspace_id',
        value: req.deps.workspace.id,
        action: FilterActions.EQUALS
      }]
    };
    const workspaceUser: WorkspaceUser | undefined = await WorkspaceUser.find<WorkspaceUser>(req.db, workspaceUserQuery);

    if (!workspaceUser) {
      const newWorkspaceUser = new InsertWorkspaceUserSchema({
        userId: datum.userId,
        workspaceId: req.deps.workspace.id,
        permissionLevel: Permissions.READ
      });
      await WorkspaceUser.create<WorkspaceUser>(req.db, newWorkspaceUser);
    }

    const departmentUserQuery: APIFilter = {
      filters: [{
        column: 'user_id',
        value: user.mi,
        action: FilterActions.EQUALS
      },
      {
        column: 'department_id',
        value: datum.departmentId as number,
        action: FilterActions.EQUALS
      }]
    };
    const departmentUser: DepartmentUser | undefined = await DepartmentUser.find<DepartmentUser>(req.db, departmentUserQuery);
    if (departmentUser) throw new ArgumentsError("User already assigned to this department");

    const newDepartmentUser = new InsertDepartmentUserSchema({
      userId: datum.userId,
      workspaceId: req.deps.workspace.id,
      departmentId: datum.departmentId,
      permissionLevel: datum.departmentPermissionLevel
    });
    const createdDepartmentUser: DepartmentUser = await DepartmentUser.create<DepartmentUser>(req.db, newDepartmentUser);

    // Handle notification
    const newNotification = new InsertNotificationSchema({
      workspaceId: req.deps.workspace.id,
      departmentId: datum.departmentId,
      description: Consts.departmentUserCreateNotification(`${soldier?.firstName} ${soldier?.lastName}`),
      seen: false,
      endpoint: `workspaces/${req.deps.workspace.id}/departments/${datum.departmentId}`
    });
    await Notification.create<Notification>(req.db, newNotification);

    return createdDepartmentUser;
  }));
}, DepartmentUserSchema, HTTPStatuses.HTTP_201_CREATED);

export const updateDepartmentUser = Route(async (req: Request) => {
  const departmentUser: DepartmentUser = req.deps.departmentUser;
  return await departmentUser.update<DepartmentUser>(req.db, req.body);
}, DepartmentUserSchema);

export const deleteDepartmentUser = Route(async (req: Request) => {
  const departmentUser: DepartmentUser = req.deps.departmentUser;
  await departmentUser.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);