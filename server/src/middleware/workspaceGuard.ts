import { Request, Response, NextFunction } from 'express';
import { NotFoundError } from "@/errors/errors";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { WorkspaceUser } from "@/db/models/workspace-user-model";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";

async function workspaceGuard(req: Request, res: Response, next: NextFunction): Promise<void> {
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

    if (!workspaceUser) {
      throw new NotFoundError('Not found');
    }

    next();
  } catch (e: any) {
    next(e);
  }
};

export default workspaceGuard;