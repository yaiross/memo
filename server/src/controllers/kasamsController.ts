import { Kasam } from "@/db/models/kasam-model";
import { BaseResponse } from "@/generics/classes/base-response";
import { Response, Request, NextFunction } from 'express';

export async function listKasams(req: Request, res: Response, next: NextFunction) {
  const kasams = await Kasam.list<Kasam>(req.db);
  res.send(new BaseResponse(kasams));
  next();
};

export async function getKasam(req: Request, res: Response, next: NextFunction) {
  const kasam: Kasam = req.deps.kasam;
  res.send(new BaseResponse(kasam));
  next();
};