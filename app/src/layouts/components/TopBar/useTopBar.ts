import * as WorkspaceNotificationsService from "services/workspace-notifications-service";
import * as DepartmentNotificationsService from "services/department-notifications-service";
import useCurrentPath from "hooks/useCurrentPath";
import { UserContext } from "providers/UserProvider/UserProvider";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import { Notification } from "generics/interfaces/models/notification";
import { NotificationsContext } from "providers/NotificationsProvider/NotificationsProvider";

function useTopBar() {
  const { notifications, fetchNotifications } = useContext(NotificationsContext);
  const { userWorkspace } = useContext(WorkspaceContext);
  const { department } = useContext(DepartmentContext);
  const { user } = useContext(UserContext);
  const currentPath = useCurrentPath();
  const navigate = useNavigate();

  const [openNotifications, setOpenNotifications] = useState<boolean>(false);

  const notificationCount: number = notifications.length;
  const notificationUnseenCount: number = notifications.filter((notification: Notification) => !notification.seen).length;

  const handleWorkspaceTabClick = (suffix: string): void => {
    const path: string = `/workspaces/${userWorkspace.id}/${suffix}`;
    const shouldReroute: boolean = path !== currentPath;
    shouldReroute && navigate(path);
  };

  const handleAdminPortalClick = (): void => {
    const path: string = `/admin`;
    const shouldReroute: boolean = path !== currentPath;
    shouldReroute && navigate(path);
  };

  const handleNotificationsMouseEnter = (): void => {
    setOpenNotifications(true);
  };

  const handleNotificationsMouseLeave = (): void => {
    setOpenNotifications(false);
  };

  const handleNotificationClick = async (notification: Notification): Promise<void> => {
    notification.endpoint && navigate(`/${notification.endpoint}`);
    if (department?.id) {
      await DepartmentNotificationsService.updateNotification(userWorkspace.id, notification.id, department.id);
    } else {
      await WorkspaceNotificationsService.updateNotification(userWorkspace.id, notification.id);
    }

    fetchNotifications();
  };

  return {
    user,
    notifications,
    notificationCount,
    openNotifications,
    notificationUnseenCount,
    handleAdminPortalClick,
    handleWorkspaceTabClick,
    handleNotificationClick,
    handleNotificationsMouseEnter,
    handleNotificationsMouseLeave
  };
}

export default useTopBar;