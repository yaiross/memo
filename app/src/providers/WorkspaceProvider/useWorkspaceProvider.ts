import * as WorkspacesService from 'services/workspaces-service';
import { useState, useEffect } from "react";
import { UserWorkspace } from "generics/interfaces/models/workspace";
import { useParams } from "react-router-dom";
import { Permissions } from "generics/enums/permissions-enums";

export interface WorkspaceContextValue {
  userWorkspace: UserWorkspace;
  isWorkspaceAdmin: boolean;
  canEditWorkspace: boolean;
  fetchWorkspace: () => Promise<void>;
}

function useWorkspaceProvider() {
  const { workspace: workspaceId } = useParams();

  const [userWorkspace, setUserWorkspace] = useState<UserWorkspace | null>(null);
  const [renderNotFound, setRenderNotFound] = useState<boolean>(false);

  const isWorkspaceAdmin: boolean = userWorkspace?.permission === Permissions.ADMIN;
  const canEditWorkspace: boolean = userWorkspace?.permission === Permissions.ADMIN || userWorkspace?.permission === Permissions.WRITE;

  useEffect(() => {
    fetchWorkspace();
  }, [workspaceId]);

  const fetchWorkspace = async (): Promise<void> => {
    const { data: workspace } = await WorkspacesService.getUserWorkspace(Number(workspaceId));
    if (!workspace) {
      setRenderNotFound(true);
      return;
    }

    setUserWorkspace(workspace);
  };

  return {
    userWorkspace,
    renderNotFound,
    isWorkspaceAdmin,
    canEditWorkspace,
    fetchWorkspace
  };
}

export default useWorkspaceProvider;
