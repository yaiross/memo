import * as WorkspacesService from 'services/workspaces-service';
import { UserContext } from "providers/UserProvider/UserProvider";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Workspace } from "generics/interfaces/models/workspace";

function HomePage() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [defaultWorkspace, setDefaultWorkspace] = useState<Workspace | null>(null);

  useEffect(() => {
    fetchDefaultWorkspace();
  }, [defaultWorkspace]);

  useEffect(() => {
    if (!defaultWorkspace) return;

    const defaultWorkspaceId = user.meta.defaultWorkspaceId;
    const defaultDepartmentId = user.meta.defaultDepartmentId;

    if (defaultDepartmentId) {
      navigate(`/workspaces/${defaultWorkspaceId}/departments/${defaultDepartmentId}`);
    } else {
      navigate(`/workspaces/${defaultWorkspaceId}`);
    }
  }, [defaultWorkspace]);

  const fetchDefaultWorkspace = async (): Promise<void> => {
    const { data: workspace } = await WorkspacesService.getUserWorkspace(user.meta.defaultWorkspaceId);
    setDefaultWorkspace(workspace);
  };

  return <></>;
}

export default HomePage;