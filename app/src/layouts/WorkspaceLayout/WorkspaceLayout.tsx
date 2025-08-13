import SideBar from "layouts/components/SideBar/SideBar";
import WorkspaceProvider from "providers/WorkspaceProvider/WorkspaceProvider";
import styles from './WorkspaceLayout.module.scss';
import ModalProvider from "providers/ModalProvider/ModalProvider";
import { Outlet } from 'react-router-dom';
import TopBar from "layouts/components/TopBar/TopBar";
import NotificationsProvider from "providers/NotificationsProvider/NotificationsProvider";

function WorkspaceLayout() {
  return (
    <WorkspaceProvider>
      <NotificationsProvider>
        <ModalProvider>
          <div className={styles.workspaceRouter}>
            <TopBar />
            <div className={styles.mainContent}>
              <SideBar />
              <div className={styles.page}>
                <Outlet />
              </div>
            </div>
          </div>
        </ModalProvider>
      </NotificationsProvider>
    </WorkspaceProvider >
  );
}

export default WorkspaceLayout;