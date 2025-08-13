import { createContext } from "react";
import useUserProvider, { UserContextValue } from "./useUserProvider";
import { RouterProvider } from "react-router-dom";
import defaultRouter from "routes/router";

export const UserContext = createContext<UserContextValue>({} as UserContextValue);

function UserProvider() {
  const { user, fetchUser } = useUserProvider();

  if (!user) return <></>;

  return (
    <UserContext.Provider value={{ user, fetchUser }}>
      <RouterProvider router={defaultRouter} />
    </UserContext.Provider>
  );
}

export default UserProvider;