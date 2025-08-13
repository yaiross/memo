import * as StringHelpers from '@/utils/string-helpers';
import { BaseModel } from "@/generics/classes/base-model";
import { Response, Request, NextFunction } from 'express';
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { Colors } from "@/generics/enums/color-enums";

export const Route = (controllerFunction: (req: Request, res: Response) => Promise<any>, schema: typeof BaseModel<any> | undefined, status: HTTPStatuses = HTTPStatuses.HTTP_200_OK) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      console.log(StringHelpers.logger(`START: Route on endpoint ${req.url}`, Colors.BLUE));

      console.log(StringHelpers.logger(`START: Controller on endpoint ${req.url}`, Colors.BLUE));
      const result: any = await controllerFunction(req, res);
      console.log(StringHelpers.logger(`END: Controller on endpoint ${req.url}`, Colors.BLUE));

      let data: any = { ...result };

      if (result && schema) {
        if (Array.isArray(result)) {
          data = [];
          for (const record of result) {
            data.push(await schema.fromOrm(record));
          }
        } else {
          data = await schema.fromOrm(result);
        }
      }

      res.statusCode = status;
      res.data = data;

      console.log(StringHelpers.logger(`END: Route on endpoint ${req.url}`, Colors.BLUE));
      next();
    } catch (e: any) {
      console.error(e);
      next(e);
    }
  };
};