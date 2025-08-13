import { createContext } from "react";
import { Children } from "generics/types/global-types";
import useWorkspaceProvider, { WorkspaceContextValue } from "providers/WorkspaceProvider/useWorkspaceProvider";
import WorkspaceOnboardingPage from "pages/WorkspaceOnboardingPage/WorkspaceOnboardingPage";
import NotFoundPage from "pages/NotFoundPage/NotFoundPage";

export const WorkspaceContext = createContext<WorkspaceContextValue>({} as WorkspaceContextValue);

interface WorkspaceProviderProps {
  children: Children;
}

function WorkspaceProvider({ children }: WorkspaceProviderProps) {
  const {
    userWorkspace,
    renderNotFound,
    isWorkspaceAdmin,
    canEditWorkspace,
    fetchWorkspace
  } = useWorkspaceProvider();

  if (renderNotFound) return <NotFoundPage />;
  if (!userWorkspace) return <></>;

  const showOnboarding: boolean = !userWorkspace.onboarding.complete;

  return (
    <WorkspaceContext.Provider value={{ userWorkspace, isWorkspaceAdmin, canEditWorkspace, fetchWorkspace }}>
      {showOnboarding && <WorkspaceOnboardingPage />}
      {!showOnboarding && children}
    </WorkspaceContext.Provider>
  );
}

export default WorkspaceProvider;