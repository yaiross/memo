import styles from './DepartmentsPage.module.scss';
import DepartmentsTable from "components/tables/DepartmentsTable/DepartmentsTable";

function DepartmentsPage() {
  return (
    <div className={styles.departmentsPage}>
      <h1>תחומים</h1>
      <DepartmentsTable />
    </div>
  );
}

export default DepartmentsPage;