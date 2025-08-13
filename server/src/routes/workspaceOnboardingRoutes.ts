import * as Controller from '@/controllers/workspaceOnboardingController';
import { Router } from 'express';

const workspaceOnboardingRouter = Router();

workspaceOnboardingRouter.post('/complete', Controller.completeWorkspaceOnboarding);

export default workspaceOnboardingRouter;