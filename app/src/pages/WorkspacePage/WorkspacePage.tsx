import TasksTable from 'components/tables/TasksTable/TasksTable';
import styles from 'pages/WorkspacePage/WorkspacePage.module.scss';
import useWorkspacePage, { WorkspacePageTab, WorkspaceTabs } from "pages/WorkspacePage/useWorkspacePage";
import { Department } from "generics/interfaces/models/department";
import DepartmentOverview from "components/general/DepartmentOverview/DepartmentOverview";
import { Contexts } from "generics/enums/context-enums";
import InputField from "components/fields/InputField/InputField";
import EmptyState from "components/general/EmptyState/EmptyState";
import DepartmentsTable from "components/tables/DepartmentsTable/DepartmentsTable";
import WorkspacePermissionsTable from "components/tables/WorkspacePermissionsTable/WorkspacePermissionsTable";
import { MouseEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScaleUnbalanced } from "@fortawesome/free-solid-svg-icons";

function WorkspacePage() {
  const {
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
  } = useWorkspacePage();

  return (
    <div className={styles.workspacePage}>
      <div className={styles.tableNavigation}>
        <span className={styles.title}>{userWorkspace.title}</span>
        <div className={styles.tabs}>
          {WORKSPACE_TABS.map((tab: WorkspacePageTab, index: number) => (
            <div
              className={`${styles.tab} ${tab.id === activeTab.id && styles.active}`}
              key={index}
              onClick={(e: MouseEvent) => handleTabClick(e, tab)}
            >
              <FontAwesomeIcon icon={tab.icon} />
              <span>{WORKSPACE_TABS_CONVERSION[tab.name]}</span>
            </div>
          ))}
        </div>
      </div>

      {activeTab.name === WorkspaceTabs.TASKS && <TasksTable context={Contexts.WORKSPACE} />}
      {activeTab.name === WorkspaceTabs.DEPARTMENTS && <DepartmentsTable />}
      {activeTab.name === WorkspaceTabs.PERMISSIONS && <WorkspacePermissionsTable />}

      <div className={styles.departmentsContainer}>
        <span className={styles.header}>{`התחומים של ${userWorkspace.title}`}</span>
        <InputField className={styles.filter} placeholder={'חפש תחום...'} onChange={handleDepartmentsFilterChange} />

        <div className={styles.departments}>
          {filteredDepartments.map((department: Department) => (
            <DepartmentOverview
              key={department.id}
              departmentId={department.id}
              disabled={!isDepartmentEnabled(department.id)}
            />
          ))}
        </div>

        {isFiltering && !hasFilteredResults && (
          <EmptyState icon={faScaleUnbalanced} title={"לא נמצאו תוצאות"} />
        )}
      </div>
    </div>
  );
}

export default WorkspacePage;