import { createContext } from "react";
import { Children } from "generics/types/global-types";
import useDepartmentProvider, { DepartmentContextValue } from "providers/DepartmentProvider/useDepartmentProvider";
import DepartmentOnboardingPage from "pages/DepartmentOnboardingPage/DepartmentOnboardingPage";
import NotFoundPage from "pages/NotFoundPage/NotFoundPage";

export const DepartmentContext = createContext<DepartmentContextValue>({} as DepartmentContextValue);

interface DepartmentProviderProps {
  children: Children;
}

function DepartmentProvider({ children }: DepartmentProviderProps) {
  const {
    department,
    renderNotFound,
    isDepartmentAdmin,
    canEditDepartment,
    fetchDepartment
  } = useDepartmentProvider();

  if (renderNotFound) return <NotFoundPage />;
  if (!department) return <></>;

  const showOnboarding: boolean = !department.onboarding.complete;

  return (
    <DepartmentContext.Provider value={{ isDepartmentAdmin, canEditDepartment, department, fetchDepartment }}>
      {showOnboarding && <DepartmentOnboardingPage />}
      {!showOnboarding && children}
    </DepartmentContext.Provider>
  );
}

export default DepartmentProvider;