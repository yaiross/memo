import { Response, Request, NextFunction } from 'express';
import { Department } from "@/db/models/department-model";
import { Task } from "@/db/models/task-model";
import { TaskType } from "@/db/models/task-type-model";
import { DatabaseSession } from "@/db/database";
import { Workspace } from "@/db/models/workspace-model";
import { Tag } from "@/db/models/tag-model";
import { WorkspaceUser } from "@/db/models/workspace-user-model";
import { DepartmentUser } from "@/db/models/department-user-model";
import { Kasam } from "@/db/models/kasam-model";
import { User as UserModel } from '@/db/models/user-model';
import { UserWorkspace } from "@/db/models/user-workspace-model";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { Notification } from "@/db/models/notification-model";

declare global {
  namespace Express {
    interface Request {
      sender: UserModel;
      db: DatabaseSession;
      deps: Record<string, any>;
    }

    interface Response {
      data: Record<string, any>;
    }
  }
}

export async function depDB(req: any, res: Response, next: NextFunction) {
  try {
    req.db = new DatabaseSession();
    next();
  } catch (e: any) {
    console.error(`Error: dependency (DB): ${e}`);
    next(e);
  }
}

export async function depWorkspace(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.workspace = await Workspace.find(req.db, +req.params.workspaceId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (WORKSPACE): ${e}`);
    next(e);
  }
}

export async function depUserWorkspace(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.userWorkspace = await UserWorkspace.find(req.db, +req.params.workspaceId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (USER_WORKSPACE): ${e}`);
    next(e);
  }
}

export async function depDepartment(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.department = await Department.find(req.db, +req.params.departmentId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (DEPARTMENT): ${e}`);
    next(e);
  }
}

export async function depWorkspaceUser(req: Request, res: Response, next: NextFunction) {
  try {
    const apiFilter: APIFilter = {
      filters: [{
        column: 'user_id',
        value: req.params.userId,
        action: FilterActions.EQUALS
      },
      {
        column: 'workspace_id',
        value: req.params.workspaceId,
        action: FilterActions.EQUALS
      }]
    };
    req.deps.workspaceUser = await WorkspaceUser.find(req.db, apiFilter);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (WORKSPACE_USER): ${e}`);
    next(e);
  }
}

export async function depDepartmentUser(req: Request, res: Response, next: NextFunction) {
  try {
    const apiFilter: APIFilter = {
      filters: [{
        column: 'user_id',
        value: req.params.userId,
        action: FilterActions.EQUALS
      },
      {
        column: 'department_id',
        value: req.params.departmentId,
        action: FilterActions.EQUALS
      }]
    };
    req.deps.departmentUser = await DepartmentUser.find(req.db, apiFilter);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (DEPARTMENT_USER): ${e}`);
    next(e);
  }
}

export async function depKasam(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.kasam = await Kasam.find(req.db, +req.params.kasamId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (KASAM): ${e}`);
    next(e);
  }
}

export async function depTask(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.task = await Task.find(req.db, +req.params.taskId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (TASK): ${e}`);
    next(e);
  }
}

export async function depTaskType(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.taskType = await TaskType.find(req.db, +req.params.taskTypeId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (TASK_TYPE): ${e}`);
    next(e);
  }
}

export async function depTag(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.tag = await Tag.find(req.db, +req.params.tagId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (TAG): ${e}`);
    next(e);
  }
}

export async function depNotification(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.notification = await Notification.find(req.db, +req.params.notificationId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (NOTIFICATION): ${e}`);
    next(e);
  }
}

export async function depTicket(req: Request, res: Response, next: NextFunction) {
  try {
    req.deps.ticket = await Kasam.find(req.db, +req.params.ticketId);
    next();
  } catch (e: any) {
    console.error(`Error: dependency (TICKET): ${e}`);
    next(e);
  }
}