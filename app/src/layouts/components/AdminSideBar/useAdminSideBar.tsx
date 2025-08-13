import { useNavigate } from "react-router-dom";
import useCurrentPath from "hooks/useCurrentPath";

function useAdminSideBar() {
  const currentPath = useCurrentPath();
  const navigate = useNavigate();

  const handleTabClick = (suffix: string): void => {
    const path: string = `/admin/${suffix}`;
    const shouldReroute: boolean = path !== currentPath;
    shouldReroute && navigate(path);
  };

  const navigateToHomePage = (): void => {
    const path: string = `/`;
    navigate(path);
  };

  return {
    handleTabClick,
    navigateToHomePage,
  };
}

export default useAdminSideBar;