import * as Controller from '@/controllers/usersController';
import { Router } from 'express';

const usersRouter = Router();

usersRouter.get('/me', Controller.getMe);
usersRouter.get('/', Controller.getSoldier);

export default usersRouter;