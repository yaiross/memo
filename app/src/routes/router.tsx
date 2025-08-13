import * as Config from 'utils/config';
import { createBrowserRouter } from "react-router-dom";
import AppLayout from "layouts/AppLayout/AppLayout";
import NotFoundPage from "pages/NotFoundPage/NotFoundPage";
import appRouter from "routes/appRouter";
import adminRouter from "routes/adminRouter";
import AdminLayout from "layouts/AdminLayout/AdminLayout";

const defaultRouter = createBrowserRouter([
  {
    path: '',
    element: <AppLayout />,
    children: [...appRouter]
  },
  {
    path: 'admin',
    element: <AdminLayout />,
    children: [...adminRouter]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
], { basename: Config.ROUTER_BASENAME });

export default defaultRouter;
