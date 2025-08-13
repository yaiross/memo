import TasksTable from 'components/tables/TasksTable/TasksTable';
import styles from 'pages/DepartmentPage/DepartmentPage.module.scss';
import { Contexts } from "generics/enums/context-enums";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useDepartmentPage, { DepartmentPageTab, DepartmentTabs } from "pages/DepartmentPage/useDepartmentPage";
import TaskTypesTable from "components/tables/TaskTypesTable/TaskTypesTable";
import TagsTable from "components/tables/TagsTable/TagsTable";
import DepartmentPermissionsTable from "components/tables/DepartmentPermissionsTable/DepartmentPermissionsTable";
import { MouseEvent } from "react";

function DepartmentPage() {
  const {
    activeTab,
    currentDepartment,
    DEPARTMENT_TABS,
    DEPARTMENT_TABS_CONVERSION,
    handleTabClick
  } = useDepartmentPage();

  return (
    <div className={styles.departmentPage}>
      <div className={styles.tableNavigation}>
        <span className={styles.title}>{currentDepartment?.title}</span>
        <div className={styles.tabs}>
          {DEPARTMENT_TABS.map((tab: DepartmentPageTab, index: number) => (
            <div
              className={`${styles.tab} ${tab.id === activeTab.id && styles.active}`}
              key={index}
              onClick={(e: MouseEvent) => handleTabClick(e, tab)}
            >
              <FontAwesomeIcon icon={tab.icon} />
              <span>{DEPARTMENT_TABS_CONVERSION[tab.name]}</span>
            </div>
          ))}
        </div>
      </div>

      {activeTab.name === DepartmentTabs.TASKS && <TasksTable context={Contexts.DEPARTMENT} />}
      {activeTab.name === DepartmentTabs.TASK_TYPES && <TaskTypesTable />}
      {activeTab.name === DepartmentTabs.TAGS && <TagsTable />}
      {activeTab.name === DepartmentTabs.PERMISSIONS && <DepartmentPermissionsTable />}
    </div>
  );
}

export default DepartmentPage;