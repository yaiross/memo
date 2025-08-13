import { Task } from "@/db/models/task-model";
import { ArgumentsError } from "@/errors/errors";
import { Request, Response, NextFunction } from "express";

const MAX_TITLE_CHARS = 75;
const MAX_DESCRIPTION_CHARS = 750;
const MAX_TAGS = 3;

async function taskValidator(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const task: Task = req.body;

    // Validate title
    if (task.title.length > MAX_TITLE_CHARS) {
      throw new ArgumentsError(`Title character limit is ${MAX_TITLE_CHARS}`);
    }

    // Validate description
    if (task.description?.length > MAX_DESCRIPTION_CHARS) {
      throw new ArgumentsError(`Description character limit is ${MAX_TITLE_CHARS}`);
    }

    // Validate tags
    if (task.tagIds?.length > MAX_TAGS) {
      throw new ArgumentsError(`Tag limit is ${MAX_TAGS}`);
    }

    next();
  } catch (e: any) {
    next(e);
  }
}

export default taskValidator;