import * as StringHelpers from '@/utils/string-helpers';
import { BaseResponse } from "@/generics/classes/base-response";
import { Colors } from "@/generics/enums/color-enums";
import { Request, Response } from 'express';

async function finalize(req: Request, res: Response): Promise<void> {
  console.log(StringHelpers.logger(`START: Finalize Middleware on endpoint ${req.url}`, Colors.BLUE));

  req.db.disconnect();
  res.status(res.statusCode).send(new BaseResponse(res.data));

  console.log(StringHelpers.logger(`END: Finalize Middleware on endpoint ${req.url}`, Colors.BLUE));
}

export default finalize;