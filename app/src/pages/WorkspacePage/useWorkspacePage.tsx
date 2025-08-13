import * as DepartmentsService from 'services/departments-service';
import { MouseEvent, useContext, useEffect, useMemo, useState } from "react";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { Department, UserDepartment } from "generics/interfaces/models/department";
import useAPI from "hooks/useAPI";
import { IconDefinition, faTag, faTasks, faUserLock } from "@fortawesome/free-solid-svg-icons";

export enum WorkspaceTabs {
  TASKS = "tasks",
  DEPARTMENTS = "departments",
  PERMISSIONS = "permissions"
}

export interface WorkspacePageTab {
  id: number;
  name: WorkspaceTabs;
  icon: IconDefinition;
}

const WORKSPACE_TABS: WorkspacePageTab[] = [
  { id: 1, name: WorkspaceTabs.TASKS, icon: faTasks },
  { id: 2, name: WorkspaceTabs.DEPARTMENTS, icon: faTag },
  { id: 3, name: WorkspaceTabs.PERMISSIONS, icon: faUserLock }
];

const WORKSPACE_TABS_CONVERSION: Record<WorkspaceTabs, string> = {
  [WorkspaceTabs.TASKS]: "משימות",
  [WorkspaceTabs.DEPARTMENTS]: "תחומים",
  [WorkspaceTabs.PERMISSIONS]: "הרשאות"
};

function useWorkspacePage() {
  const { userWorkspace, fetchWorkspace } = useContext(WorkspaceContext);

  const {
    response: { data: allDepartments = [] }
  } = useAPI(() => DepartmentsService.listDepartments(userWorkspace.id), [userWorkspace]);

  const [activeTab, setActiveTab] = useState<WorkspacePageTab>(WORKSPACE_TABS[0]);
  const [filter, setFilter] = useState<string>('');

  const filteredDepartments: Department[] = useMemo(() => {
    return allDepartments.filter((department: Department) => department.title.includes(filter));
  }, [filter, allDepartments]);

  const hasFilteredResults: boolean = filteredDepartments.length > 0;
  const isFiltering: boolean = filter !== '';

  useEffect(() => {
    fetchWorkspace();
  }, []);

  const isDepartmentEnabled = (departmentId: number): boolean => {
    const departmentExists: boolean = userWorkspace.departments.some((department: UserDepartment) => department.id === departmentId);
    return departmentExists;
  };

  const handleDepartmentsFilterChange = (value: any): void => {
    setFilter(value);
  };

  const handleTabClick = (_: MouseEvent, tab: WorkspacePageTab): void => {
    setActiveTab(tab);
  };

  return {
    activeTab,
    isFiltering,
    userWorkspace,
    hasFilteredResults,
    filteredDepartments,
    WORKSPACE_TABS,
    WORKSPACE_TABS_CONVERSION,
    handleTabClick,
    isDepartmentEnabled,
    handleDepartmentsFilterChange
  };
}

export default useWorkspacePage;