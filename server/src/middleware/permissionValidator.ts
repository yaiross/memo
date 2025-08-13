import { ArgumentsError } from "@/errors/errors";
import { DepartmentPermissionData, WorkspacePermissionData } from "@/generics/interfaces/permission-interfaces";
import ArmyData from "@/services/ArmyData/army-data";
import { Soldier } from "@/services/ArmyData/interfaces";
import { Request, Response, NextFunction } from "express";

type Permission = WorkspacePermissionData | DepartmentPermissionData;

async function permissionValidator(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const permissions: Permission[] = req.body;
    const userIds: number[] = permissions.map((permission: Permission) => permission.userId);

    if (userIds.some((userId: number) => typeof userId !== 'number')) {
      throw new ArgumentsError('Mispar ishi must be an integer');
    }

    await Promise.all(userIds.map(async (userId: number): Promise<void> => {
      const soldier: Soldier | undefined = await ArmyData.getSoldier(userId);
      if (!soldier) {
        throw new ArgumentsError('Mispar ishi does not exist');
      }
    }));

    next();
  } catch (e: any) {
    next(e);
  }
}

export default permissionValidator;