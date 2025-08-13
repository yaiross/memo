import { User } from "@/db/models/user-model";
import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from "@/errors/errors";

async function authentication(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const mi: number | undefined = parseInt((req.headers.authorization as any).replace(/\D/g, ""));
    if (!mi) {
      throw new UnauthorizedError('Unauthorized');
    }

    const user: User | undefined = await User.find<User>(req.db, mi);
    if (!user) {
      throw new UnauthorizedError('Unauthorized');
    }

    req.sender = user;
    next();
  } catch (e: any) {
    next(e);
  }
};

export default authentication;