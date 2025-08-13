import AdminSideBar from "layouts/components/AdminSideBar/AdminSideBar";
import styles from './AdminLayout.module.scss';
import { Outlet } from 'react-router-dom';

function AdminLayout() {
  return (
    <div className={styles.adminRouter}>
      <AdminSideBar />
      <div className={styles.page}>
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;