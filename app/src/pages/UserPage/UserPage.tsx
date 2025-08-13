import * as WorkspacesService from 'services/workspaces-service';
import styles from 'pages/UserPage/UserPage.module.scss';
import { UserWorkspace } from "generics/interfaces/models/workspace";
import { PERMISSIONS } from "generics/maps/permissions-maps";
import Icon from "components/general/Icon/Icon";
import { UserDepartment } from "generics/interfaces/models/department";
import { useNavigate } from "react-router-dom";
import useAPI from "hooks/useAPI";

function UserPage() {
  const navigate = useNavigate();

  const { response: { data: userWorkspaces = [] } } = useAPI(() => WorkspacesService.listUserWorkspaces());

  const handleDepartmentClick = (department: UserDepartment): void => {
    navigate(`/workspaces/${department.workspaceId}/departments/${department.id}`);
  };

  const handleWorkspaceClick = (workspace: UserWorkspace): void => {
    navigate(`/workspaces/${workspace.id}`);
  };

  return (
    <div className={styles.userPage}>
      <h1>מבט על שלי</h1>

      <div className={styles.userAssignments}>
        {userWorkspaces.map((workspace: UserWorkspace) => (
          <div className={styles.assignment} key={workspace.id}>
            <div className={styles.workspace} onClick={() => handleWorkspaceClick(workspace)}>
              <Icon id={workspace.id} text={workspace.title.slice(0, 2)} dynamic={false} />
              <div className={styles.workspaceDetails}>
                <div className={styles.detail}>
                  <span className={styles.title}>{workspace.title}</span>
                  <span className={styles.type}>סביבה</span>
                </div>
                <span className={styles.permission}>{PERMISSIONS[workspace.permission]}</span>
              </div>
            </div>

            {workspace.departments
              .filter((department: UserDepartment): boolean => department.workspaceId === workspace.id)
              .map((department: UserDepartment) => (
                <div className={styles.department} key={department.id} onClick={() => handleDepartmentClick(department)}>
                  <Icon id={department.id} text={department.title.slice(0, 2)} dynamic={false} />
                  <div className={styles.departmentDetails}>
                    <div className={styles.detail}>
                      <span className={styles.title}>{department.title}</span>
                      <span className={styles.type}>תחום</span>
                    </div>
                    <span className={styles.permission}>{PERMISSIONS[department.permission]}</span>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserPage;