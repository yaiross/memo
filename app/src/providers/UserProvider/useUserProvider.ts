import * as UsersService from 'services/users-service';
import { User } from "generics/interfaces/models/user";
import { useEffect, useState } from "react";

export interface UserContextValue {
  user: User;
  fetchUser: () => void;
}

function useUserProvider() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async (): Promise<void> => {
    const { data: user } = await UsersService.getMe();
    setCurrentUser(user);
  };

  return { user: currentUser, fetchUser };
}

export default useUserProvider;