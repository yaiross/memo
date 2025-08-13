import AdminPage from "pages/AdminPage/AdminPage";
import TicketsPage from "pages/TicketsPage/TicketsPage";

const adminRouter = [{
  path: '',
  children: [{
    index: true,
    element: <AdminPage />
  },
  {
    path: 'tickets',
    children: [
      {
        index: true,
        element: <TicketsPage />
      },
      {
        path: ':ticket',
        element: <>ticketOverview</>,
      }
    ]
  }]
}];

export default adminRouter;