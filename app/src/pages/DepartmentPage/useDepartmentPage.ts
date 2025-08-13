import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faFlag, faTag, faTasks, faUserLock } from "@fortawesome/free-solid-svg-icons";
import { Department } from "generics/interfaces/models/department";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { MouseEvent, useContext, useState } from "react";
import { useParams } from "react-router-dom";

export enum DepartmentTabs {
  TASKS = "tasks",
  TASK_TYPES = "task-types",
  TAGS = "tags",
  PERMISSIONS = "permissions"
}

export interface DepartmentPageTab {
  id: number;
  name: DepartmentTabs;
  icon: IconDefinition;
}

const DEPARTMENT_TABS: DepartmentPageTab[] = [
  { id: 1, name: DepartmentTabs.TASKS, icon: faTasks },
  { id: 2, name: DepartmentTabs.TASK_TYPES, icon: faFlag },
  { id: 3, name: DepartmentTabs.TAGS, icon: faTag },
  { id: 4, name: DepartmentTabs.PERMISSIONS, icon: faUserLock }
];

const DEPARTMENT_TABS_CONVERSION: Record<DepartmentTabs, string> = {
  [DepartmentTabs.TASKS]: "משימות",
  [DepartmentTabs.TASK_TYPES]: "סוגי משימות",
  [DepartmentTabs.TAGS]: "תגיות",
  [DepartmentTabs.PERMISSIONS]: "הרשאות"
};

function useDepartmentPage() {
  const { userWorkspace } = useContext(WorkspaceContext);
  const params = useParams();

  const [activeTab, setActiveTab] = useState<DepartmentPageTab>(DEPARTMENT_TABS[0]);

  const departmentId: number = Number(params.department);
  const currentDepartment: Department | undefined = userWorkspace.departments.find((department: Department) => department.id === departmentId);

  const handleTabClick = (_: MouseEvent, tab: DepartmentPageTab): void => {
    setActiveTab(tab);
  };

  return {
    activeTab,
    currentDepartment,
    DEPARTMENT_TABS,
    DEPARTMENT_TABS_CONVERSION,
    handleTabClick
  };
}

export default useDepartmentPage;

