import { Pie } from 'react-chartjs-2';
import styles from './DepartmentOverview.module.scss';
import { TASK_STATUSES } from 'generics/maps/status-maps';
import { TaskStatuses } from 'generics/enums/status-enums';
import { PERMISSIONS } from "generics/maps/permissions-maps";
import { Permissions } from "generics/enums/permissions-enums";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faUserTie } from "@fortawesome/free-solid-svg-icons";
import useDepartmentOverview from 'components/general/DepartmentOverview/useDepartmentOverview';

export interface DepartmentOverviewProps {
  disabled: boolean;
  departmentId: number;
}

function DepartmentOverview({ disabled, departmentId }: DepartmentOverviewProps) {
  const {
    chartData,
    hasContent,
    department,
    permission,
    handleDepartmentOverviewClick
  } = useDepartmentOverview({ disabled, departmentId });

  if (!department) return <></>;

  return (
    <div className={`${styles.departmentOverview} ${disabled && styles.disabled}`} onClick={handleDepartmentOverviewClick}>
      <div className={styles.header}>
        <header className={styles.name}>
          {department.title}
        </header>
        <span className={styles.permission}>{PERMISSIONS[permission as Permissions]}</span>
      </div>

      {hasContent && (
        <div className={styles.content}>
          <div className={styles.section}>
            <span className={styles.sectionTitle}>סטטוס משימות</span>
            <div className={styles.pieWrapper}>
              <Pie className={styles.pie} data={chartData as any} options={{ animation: true, plugins: { legend: { display: false } } }} />
            </div>
            <div className={styles.statusMap}>
              {Object.values(TaskStatuses).map((status: TaskStatuses) => (
                <div className={styles.statusContainer} key={status}>
                  <span className={`${styles.status} ${styles[status]}`}></span>
                  <span>{TASK_STATUSES[status]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.userStat}>
              <FontAwesomeIcon icon={faUser} />
              <span className={styles.statTitle}>משתמשים:</span>
              {department.overview.userStats.numUsers}
            </div>
            <div className={styles.userStat}>
              <FontAwesomeIcon icon={faUserTie} />
              <span className={styles.statTitle}>מנהלים:</span>
              {department.overview.userStats.numAdminUsers}
            </div>
          </div>
        </div>
      )}

      {!hasContent && (
        <div className={styles.noContent}>
          <span>אין עדיין תוכן</span>
        </div>
      )}
    </div>
  );
}

export default DepartmentOverview;