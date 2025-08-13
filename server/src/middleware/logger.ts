import { Colors } from "@/generics/enums/color-enums";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { COLORS } from "@/generics/maps/color-maps";
import { HTTP_STATUSES } from "@/generics/maps/http-status-maps";
import { NextFunction, Request, Response } from 'express';

async function logger(req: Request, res: Response, next: NextFunction): Promise<void> {
  const log = `${req.method} ${req.url} ${res.statusCode} ${HTTP_STATUSES[res.statusCode]}`;

  let logColor: string = '';
  if ([
    HTTPStatuses.HTTP_200_OK, HTTPStatuses.HTTP_201_CREATED,
    HTTPStatuses.HTTP_202_ACCEPTED, HTTPStatuses.HTTP_204_NO_CONTENT
  ].includes(res.statusCode)) {
    logColor = COLORS[Colors.GREEN];
  } else {
    logColor = COLORS[Colors.RED];
  }

  console.log(logColor + log + COLORS[Colors.DEFAULT]);
  next();
}

export default logger;