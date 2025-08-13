import styles from './WorkspaceOnboardingPage.module.scss';
import Icon from "components/general/Icon/Icon";
import { useContext } from "react";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import WorkspaceOnboardingForm from "components/forms/WorkspaceOnboardingForm/WorkspaceOnboardingForm";

function WorkspaceOnboardingPage() {
  const { userWorkspace } = useContext(WorkspaceContext);

  return (
    <div className={styles.workspaceOnboardingPage}>
      <div className={styles.form}>
        <WorkspaceOnboardingForm />
      </div>

      <div className={styles.info}>
        <header>
          <h1>ברוך הבא</h1>
          <h1>למערכת ניהול משימות!</h1>
        </header>
        <Icon id={userWorkspace.id} text={userWorkspace.title[0]} dynamic={false} />
        <span className={styles.workspaceTitle}>{userWorkspace.title}</span>
      </div>
    </div>
  );
}

export default WorkspaceOnboardingPage;