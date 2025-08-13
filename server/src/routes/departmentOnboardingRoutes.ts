import * as Controller from '@/controllers/departmentOnboardingController';
import { Router } from 'express';

const departmentOnboardingRouter = Router();

departmentOnboardingRouter.post('/complete', Controller.completeDepartmentOnboarding);

export default departmentOnboardingRouter;