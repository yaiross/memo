import { ResponseError } from "@/errors/errors";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { Request, Response, NextFunction } from 'express';

async function handleError(error: ResponseError, req: Request, res: Response, next: NextFunction): Promise<void> {
  if (error) {
    if (error instanceof ResponseError) {
      res.statusCode = (error.constructor as typeof ResponseError).statusCode || res.statusCode;
      res.data = { message: error.message };
    } else {
      res.statusCode = (error as any).status || HTTPStatuses.HTTP_500_INTERNAL_SERVER_ERROR;
      res.data = { message: `Internal Server Error: ${(error as any).message}` };
    }
  }

  next();
}

export default handleError;