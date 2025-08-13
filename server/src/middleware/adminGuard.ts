import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from "@/errors/errors";

async function adminGuard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.sender.isAdmin) {
      throw new UnauthorizedError('Unauthorized');
    }

    next();
  } catch (e: any) {
    next(e);
  }
};

export default adminGuard;