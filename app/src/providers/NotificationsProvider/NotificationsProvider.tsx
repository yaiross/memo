import { createContext } from "react";
import { Children } from "generics/types/global-types";
import useNotificationsProvider, { NotificationsContextValue } from "providers/NotificationsProvider/useNotificationsProvider";

export const NotificationsContext = createContext<NotificationsContextValue>({} as NotificationsContextValue);

interface NotificationsProviderProps {
  children: Children;
}

function NotificationsProvider({ children }: NotificationsProviderProps) {
  const {
    notifications,
    fetchNotifications
  } = useNotificationsProvider();

  return (
    <NotificationsContext.Provider value={{ notifications, fetchNotifications }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export default NotificationsProvider;