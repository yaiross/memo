import * as Controller from '@/controllers/adminController';
import ticketsRouter from "@/routes/ticketsRoutes";
import { Router } from 'express';

export const adminRouter = Router();

adminRouter.get('', Controller.getSummary);
adminRouter.get('/overview', Controller.getOverview);

adminRouter.use('/tickets', ticketsRouter);