import { Request } from 'express';
import { SoldierSchema, UserSchema } from "@/generics/classes/schemas/user-schemas";
import { Route } from "@/controllers/utils/route";
import ArmyData from "@/services/ArmyData/army-data";
import { ArgumentsError } from "@/errors/errors";

export const getMe = Route(async (req: Request) => {
  return req.sender;
}, UserSchema);

export const getSoldier = Route(async (req: Request) => {
  if (!req.query.mi) {
    throw new ArgumentsError('MI is required');
  }
  const soldier = await ArmyData.getSoldier(Number(req.query.mi));
  return soldier;
}, SoldierSchema);