import DepartmentPage from "pages/DepartmentPage/DepartmentPage";
import WorkspaceLayout from "layouts/WorkspaceLayout/WorkspaceLayout";
import WorkspacePage from "pages/WorkspacePage/WorkspacePage";
import HomePage from "pages/HomePage/HomePage";
import TaskPage from "pages/TaskPage/TaskPage";
import UserPage from "pages/UserPage/UserPage";
import ContactPage from "pages/ContactPage/ContactPage";
import DepartmentsPage from "pages/DepartmentsPage/DepartmentsPage";
import ComingSoonPage from "pages/ComingSoonPage/ComingSoonPage";
import DepartmentLayout from "layouts/DepartmentLayout/DepartmentLayout";
import AboutPage from "pages/AboutPage/AboutPage";

const appRouter = [
  {
    path: '',
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'workspaces',
        children: [
          {
            index: true,
            handle: {},
            element: <ComingSoonPage />
          },
          {
            path: ':workspace',
            element: <WorkspaceLayout />,
            children: [
              {
                index: true,
                element: <WorkspacePage />,
              },
              {
                path: 'user',
                element: <UserPage />
              },
              {
                path: 'settings',
                element: <ComingSoonPage />
              },
              {
                path: 'contact',
                element: <ContactPage />
              },
              {
                path: 'about',
                element: <AboutPage />
              },
              {
                path: 'departments',
                children: [
                  {
                    index: true,
                    element: <DepartmentsPage />
                  },
                  {
                    path: ':department',
                    element: <DepartmentLayout />,
                    children: [
                      {
                        index: true,
                        element: <DepartmentPage />
                      },
                      {
                        path: 'tasks/:task',
                        element: <TaskPage />
                      },
                      // {
                      //   path: 'settings',
                      //   element: <DepartmentSettingsPage />
                      // }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

export default appRouter;