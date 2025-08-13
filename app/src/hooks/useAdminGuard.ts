import { UserContext } from 'providers/UserProvider/UserProvider';
import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useAdminGuard = () => {
  const context = useContext(UserContext);
  const navigate = useNavigate();

  const { user } = context;

  useEffect(() => {
    if (user?.isAdmin) {
      navigate('/');
    }
  }, [user, navigate]);

  return context;
};

export default useAdminGuard;