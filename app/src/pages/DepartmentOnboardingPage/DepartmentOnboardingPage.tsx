import styles from './DepartmentOnboardingPage.module.scss';
import Icon from "components/general/Icon/Icon";
import { useContext } from "react";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import DepartmentOnboardingForm from "components/forms/DepartmentOnboardingForm/DepartmentOnboardingForm";

function DepartmentOnboardingPage() {
  const { department } = useContext(DepartmentContext);

  return (
    <div className={styles.departmentOnboardingPage}>
      <div className={styles.form}>
        <DepartmentOnboardingForm />
      </div>

      <div className={styles.info}>
        <h1>ברוך הבא</h1>
        <h1>למערכת ניהול משימות!</h1>
        <Icon id={department.id} text={department.title[0]} dynamic={false} />
        <span className={styles.departmentTitle}>{department.title}</span>
      </div>
    </div>
  );
}

export default DepartmentOnboardingPage;