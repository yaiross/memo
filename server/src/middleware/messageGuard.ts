import { Request, Response, NextFunction } from 'express';
import { ArgumentsError, RequestsError } from "@/errors/errors";
import { Task } from "@/db/models/task-model";

const MAX_MESSAGE_COUNT = 3;

async function messageGuard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task: Task | undefined = await Task.find<Task>(req.db, req.deps.task.id);
    if (!task) {
      throw new ArgumentsError('Unprocessable entity');
    }

    const isOwnerMessage: boolean = req.sender.mi === task.ownerId;

    // Determine if creation is permitted
    if (isOwnerMessage && task.meta.ownerMessageCount >= MAX_MESSAGE_COUNT) {
      throw new RequestsError('Reached message limit');
    }

    if (!isOwnerMessage && task.meta.assigneeMessageCount >= MAX_MESSAGE_COUNT) {
      throw new RequestsError('Reached message limit');
    }

    next();
  } catch (e: any) {
    next(e);
  }
};

export default messageGuard;