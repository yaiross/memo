import adminGuard from "@/middleware/adminGuard";
import { adminRouter } from "@/routes/adminRoutes";
import kasamsRouter from "@/routes/kasamsRoutes";
import usersRouter from "@/routes/usersRoutes";
import { userWorkspacesRouter, workspacesRouter } from "@/routes/workspacesRoutes";
import { Router } from 'express';
// import { wrapAsyncHandlers } from "@/middleware/asyncHandler";

const apiRouter = Router();

apiRouter.use('/admin', adminGuard, adminRouter);
apiRouter.use('/users', usersRouter);
apiRouter.use('/kasams', kasamsRouter);
apiRouter.use('/workspaces', workspacesRouter);
apiRouter.use('/user-workspaces', userWorkspacesRouter);

// wrapAsyncHandlers(apiRouter);

export default apiRouter;