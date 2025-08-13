import { Bar, Pie } from "react-chartjs-2";
import styles from './AdminPage.module.scss';
import useAdminPage from "pages/AdminPage/useAdminPage";
import { TASK_STATUSES } from "generics/maps/status-maps";
import { TaskStatuses } from "generics/enums/status-enums";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBuildingUser, faUsers, faUsersRectangle } from '@fortawesome/free-solid-svg-icons';

function AdminPage() {
  const {
    workspaces,
    ticketStatusPieOptions,
    workspacesOverTimeBarOptions,
    getTicketStatusPieData,
    getWorkspacesOverTimeBarData
  } = useAdminPage();

  return (
    <div className={styles.AdminPage}>
      <h1 className={styles.title}> לוח בקרה</h1>
      <div className={styles.grid}>
        <div className={styles.generalOverview}>
          <div className={styles.generalOverviewSection}>
            <FontAwesomeIcon icon={faUsersRectangle} />
            <h1>סביבות</h1>
            <h1>{workspaces.length}</h1>
          </div>
          <div className={styles.generalOverviewSection}>
            <FontAwesomeIcon icon={faBuildingUser} />
            <h1>תחומים</h1>
            <h1>TO DO</h1>
          </div>
          <div className={styles.generalOverviewSection}>
            <FontAwesomeIcon icon={faUsers} />
            <h1>משתמשים</h1>
            <h1>TO DO</h1>
          </div>
        </div>

        <div className={styles.ticketOverview}>
          <h1>פניות</h1>
          <div className={styles.pieWrapper}>
            <Pie data={getTicketStatusPieData} options={ticketStatusPieOptions} />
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

        <div className={styles.workspacesOverTimeBar}>
          <h1>מספר סביבות שנוצרו כל חודש</h1>
          <Bar data={getWorkspacesOverTimeBarData} options={workspacesOverTimeBarOptions} />
        </div>
      </div>
    </div>
  );
}

export default AdminPage;