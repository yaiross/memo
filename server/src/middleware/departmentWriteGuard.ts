import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from "@/errors/errors";
import { Permissions } from "@/generics/enums/permission-enums";
import { FilterActions } from "@/generics/enums/api-filter-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { DepartmentUser } from "@/db/models/department-user-model";

async function departmentWriteGuard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const departmentUserFilters: APIFilter = {
      filters: [{
        column: 'user_id',
        value: req.sender.mi,
        action: FilterActions.EQUALS
      },
      {
        column: 'department_id',
        value: Number(req.params.departmentId) || req.deps.department.id,
        action: FilterActions.EQUALS
      }]
    };
    const departmentUser: DepartmentUser | undefined = await DepartmentUser.find<DepartmentUser>(req.db, departmentUserFilters);

    if (!(departmentUser?.permissionLevel === Permissions.ADMIN || departmentUser?.permissionLevel === Permissions.WRITE)) {
      throw new UnauthorizedError('Unauthorized');
    }

    next();
  } catch (e: any) {
    next(e);
  }
};

export default departmentWriteGuard;