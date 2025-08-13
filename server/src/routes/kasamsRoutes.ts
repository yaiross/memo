import * as Controller from '@/controllers/kasamsController';
import * as Deps from '@/routes/dependencies/dependencies';
import { Router } from 'express';

const kasamsRouter = Router();

kasamsRouter.get('', Controller.listKasams);
kasamsRouter.get('/:kasamId', Deps.depKasam, Controller.getKasam);

export default kasamsRouter;