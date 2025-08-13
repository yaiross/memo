import { Request, Response, NextFunction } from 'express';

export async function initializeServerParams(req: Request, res: Response, next: NextFunction): Promise<void> {
  req.deps = {};
  res.data = {};
  next();
}