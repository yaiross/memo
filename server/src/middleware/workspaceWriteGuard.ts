import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from "@/errors/errors";
import { Permissions } from "@/generics/enums/permission-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { WorkspaceUser } from "@/db/models/workspace-user-model";

async function workspaceWriteGuard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const workspaceUserFilters: APIFilter = {
      filters: [{
        column: 'user_id',
        value: req.sender.mi,
        action: FilterActions.EQUALS
      },
      {
        column: 'workspace_id',
        value: Number(req.params.workspaceId) || req.deps.workspace.id,
        action: FilterActions.EQUALS
      }]
    };
    const workspaceUser: WorkspaceUser | undefined = await WorkspaceUser.find<WorkspaceUser>(req.db, workspaceUserFilters);

    if (!(workspaceUser?.permissionLevel === Permissions.ADMIN || workspaceUser?.permissionLevel === Permissions.WRITE)) {
      throw new UnauthorizedError('Unauthorized');
    }

    next();
  } catch (e: any) {
    next(e);
  }
};

export default workspaceWriteGuard;