import { Outlet } from 'react-router-dom';
import DepartmentProvider from "providers/DepartmentProvider/DepartmentProvider";

function DepartmentLayout() {
  return (
    <DepartmentProvider>
      <Outlet />
    </DepartmentProvider>
  );
}

export default DepartmentLayout;