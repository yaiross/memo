import * as ObjectHelpers from '@/utils/object-helpers';
import * as Consts from '@/utils/consts';
import { Request } from 'express';
import { Workspace } from "@/db/models/workspace-model";
import { WorkspaceUser } from "@/db/models/workspace-user-model";
import { UserWorkspaceSchema, WorkspaceSchema } from "@/generics/classes/schemas/workspace-schemas";
import { InsertWorkspaceUserSchema, WorkspaceUserSchema } from "@/generics/classes/schemas/workspace-user-schemas";
import { Route } from "@/controllers/utils/route";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter, Filter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions, FilterSeparators } from "@/generics/enums/api-filter-enums";
import { InsertTicketSchema, TicketSchema } from "@/generics/classes/schemas/ticket-schemas";
import { Ticket } from "@/db/models/ticket-model";
import { UserWorkspace } from "@/db/models/user-workspace-model";
import { ArgumentsError } from "@/errors/errors";
import { InsertUserSchema, UserMetaSchema } from "@/generics/classes/schemas/user-schemas";
import { User } from "@/db/models/user-model";
import ArmyData from "@/services/ArmyData/army-data";
import { Soldier } from "@/services/ArmyData/interfaces";
import { WorkspacePermissionData } from "@/generics/interfaces/permission-interfaces";
import { DepartmentUser } from "@/db/models/department-user-model";
import { InsertNotificationSchema } from "@/generics/classes/schemas/notification-schemas";
import { Notification } from "@/db/models/notification-model";

export const listWorkspaces = Route(async (req: Request) => { // Admin route
  return await Workspace.list<Workspace>(req.db);
}, WorkspaceSchema);

export const listUserWorkspaces = Route(async (req: Request) => {
  const workspaceUserFilters: APIFilter = {
    filters: [{
      column: 'user_id',
      value: req.sender.mi,
      action: FilterActions.EQUALS
    } as Filter]
  };
  const workspaceUsers: WorkspaceUser[] = await WorkspaceUser.list<WorkspaceUser>(req.db, workspaceUserFilters);
  const workspaceIds: number[] = workspaceUsers.map((workspaceUser: WorkspaceUser) => workspaceUser.workspaceId);

  const workspaceFilters: APIFilter = {
    filterSeparator: FilterSeparators.OR,
    filters: workspaceIds.map((workspaceId: number) => ({
      column: 'id',
      value: workspaceId,
      action: FilterActions.EQUALS
    } as Filter))
  };
  const userWorkspaces: UserWorkspace[] = await UserWorkspace.list<UserWorkspace>(req.db, workspaceFilters);

  // Assign userId to UserWorkspace for user-workspace-model dynamic props
  userWorkspaces.forEach((userWorkspace: UserWorkspace) => {
    Object.assign(userWorkspace, { userId: req.sender.mi });
  });

  return userWorkspaces;
}, UserWorkspaceSchema);

export const getWorkspace = Route(async (req: Request) => { // Admin route
  return req.deps.workspace;
}, WorkspaceSchema);

export const getUserWorkspace = Route(async (req: Request) => {
  // Assign userId to UserWorkspace for user-workspace-model dynamic props
  Object.assign(req.deps.userWorkspace, { userId: req.sender.mi });
  return req.deps.userWorkspace;
}, UserWorkspaceSchema);

// TODO: N/A for now
// export const createWorkspace = Route(async (req: Request) => {
//   const newWorkspace = new InsertWorkspaceSchema({
//     ownerId: req.sender.mi,
//     title: req.body.title
//   });
//   const created = await Workspace.create<Workspace>(req.db, newWorkspace);

//   const newWorkspaceUser = new InsertWorkspaceUserSchema({
//     userId: req.sender.mi,
//     workspaceId: created.id
//   });
//   return await WorkspaceUser.create<WorkspaceUser>(req.db, newWorkspaceUser);
// }, WorkspaceSchema, HTTPStatuses.HTTP_201_CREATED);

export const updateWorkspace = Route(async (req: Request) => {
  const workspace: Workspace = req.deps.workspace;
  const updated = await workspace.update<Workspace>(req.db, req.body);
  return updated;
}, WorkspaceSchema);

// TODO: N/A for now
// export const deleteWorkspace = Route(async (req: Request) => {
//   const workspace: Workspace = req.deps.workspace;
//   return await workspace.delete(req.db);
// }, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);

// Workspace Users
export const listWorkspaceUsers = Route(async (req: Request) => {
  let apiFilter: APIFilter = req.query;
  if (ObjectHelpers.isEmpty(apiFilter)) {
    apiFilter = {
      filters: [{
        column: 'workspace_id',
        value: req.deps.workspace.id,
        action: FilterActions.EQUALS,
      }]
    };
  }
  return await WorkspaceUser.list<WorkspaceUser>(req.db, apiFilter);
}, WorkspaceUserSchema);

export const getWorkspaceUser = Route(async (req: Request) => {
  return req.deps.workspaceUser;
}, WorkspaceUserSchema);

export const assignWorkspaceUser = Route(async (req: Request) => {
  const data: WorkspacePermissionData[] = req.body;

  return await Promise.all(data.map(async (datum: WorkspacePermissionData) => {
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
          defaultDepartmentId: null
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
    if (workspaceUser) {
      return new ArgumentsError("User already assigned to this workspace");
    }

    const newWorkspaceUser = new InsertWorkspaceUserSchema({
      userId: user.mi,
      workspaceId: req.deps.workspace.id,
      permissionLevel: datum.workspacePermissionLevel
    });
    const createdWorkspaceUser: WorkspaceUser = await WorkspaceUser.create<WorkspaceUser>(req.db, newWorkspaceUser);

    // Handle notification
    const newNotification = new InsertNotificationSchema({
      workspaceId: req.deps.workspace.id,
      description: Consts.workspaceUserCreateNotification(`${soldier?.firstName} ${soldier?.lastName}`),
      seen: false,
      endpoint: `workspaces/${req.deps.workspace.id}`
    });
    await Notification.create<Notification>(req.db, newNotification);

    return createdWorkspaceUser;
  }));
}, WorkspaceUserSchema, HTTPStatuses.HTTP_201_CREATED);

export const updateWorkspaceUser = Route(async (req: Request) => {
  const workspaceUser: WorkspaceUser = req.deps.workspaceUser;
  return await workspaceUser.update<WorkspaceUser>(req.db, req.body);
}, WorkspaceUserSchema);

export const deleteWorkspaceUser = Route(async (req: Request) => {
  // Delete all of the user's department-users
  const departmentUserQuery: APIFilter = {
    filters: [{
      column: 'user_id',
      value: req.deps.workspaceUser.userId,
      action: FilterActions.EQUALS
    },
    {
      column: 'workspace_id',
      value: req.deps.workspaceUser.workspaceId,
      action: FilterActions.EQUALS
    }]
  };
  const departmentUsers: DepartmentUser[] = await DepartmentUser.list<DepartmentUser>(req.db, departmentUserQuery);
  await Promise.all(departmentUsers.map(async (departmentUser: DepartmentUser) => await departmentUser.delete(req.db)));

  // Delete user's workspace-user
  const workspaceUser: WorkspaceUser = req.deps.workspaceUser;
  await workspaceUser.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);

// Contact
export const createTicket = Route(async (req: Request) => {
  const newTicket = new InsertTicketSchema({
    userId: req.sender.mi,
    workspaceId: req.body.workspaceId,
    departmentId: req.body.departmentId,
    contactPhone: req.body.contactPhone,
    contactName: req.body.contactName,
    description: req.body.description
  });
  return await Ticket.create<Ticket>(req.db, newTicket);
}, TicketSchema, HTTPStatuses.HTTP_201_CREATED);