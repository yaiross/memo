import * as WorkspaceNotificationsService from "services/workspace-notifications-service";
import * as DepartmentNotificationsService from "services/department-notifications-service";
import { useState, useEffect, useContext } from "react";
import { Notification } from "generics/interfaces/models/notification";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { useParams } from "react-router-dom";

export interface NotificationsContextValue {
  notifications: Notification[];
  fetchNotifications: () => Promise<void>;
}

function useNotificationsProvider() {
  const { userWorkspace } = useContext(WorkspaceContext);
  const params = useParams();

  const [notifications, setNotifications] = useState<Notification[]>([]);

  const userWorkspaceId: number = Number(params.workspace);
  const departmentId: number = Number(params.department);

  useEffect(() => {
    fetchNotifications();
  }, [userWorkspaceId, departmentId]);

  const fetchNotifications = async (): Promise<void> => {
    let notifications: Notification[] = [];

    if (departmentId) {
      const { data: workspaceNotifications } = await DepartmentNotificationsService.listNotifications(userWorkspace.id, departmentId);
      notifications = workspaceNotifications;
    } else {
      const { data: departmentNotifications } = await WorkspaceNotificationsService.listNotifications(userWorkspace.id);
      notifications = departmentNotifications;
    }

    setNotifications(notifications);
  };

  return {
    notifications,
    fetchNotifications
  };
}

export default useNotificationsProvider;
