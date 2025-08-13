import * as WorkspacesService from 'services/workspaces-service';
import { Workspace } from "generics/interfaces/models/workspace";
import { useNavigate, useParams } from "react-router";
import styles from './WorkspaceSelector.module.scss';
import useCurrentPath from "hooks/useCurrentPath";
import useAPI from "hooks/useAPI";
import { MouseEvent, useContext } from "react";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import Icon from "components/general/Icon/Icon";
import { Department } from "generics/interfaces/models/department";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

interface WorkspaceSelectorProps {
  onMouseOver: () => void;
}

function WorkspaceSelector({ onMouseOver }: WorkspaceSelectorProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const currentPath = useCurrentPath();
  const navigate = useNavigate();
  const params = useParams();

  const departmentId: number = Number(params.department);

  const { response: { data: userWorkspaces = [] } } = useAPI(() => WorkspacesService.listUserWorkspaces(), [userWorkspace]);

  const handleWorkspaceClick = (_: MouseEvent, id: number): void => {
    const path: string = `/workspaces/${id}`;
    const shouldReroute: boolean = path !== currentPath;
    shouldReroute && navigate(path);
  };

  const getCurrentDepartmentName = (workspace: Workspace): string => {
    return workspace.departments.find((department: Department) => department.id === departmentId)?.title ?? '';
  };

  return (
    <div className={styles.workspaceSelector}>
      {userWorkspaces.map((workspace: Workspace) => (
        <div
          className={`${styles.workspace} ${userWorkspace.id === workspace.id && styles.active}`}
          key={workspace.id}
          onClick={(e: MouseEvent) => handleWorkspaceClick(e, workspace.id)}
          onMouseOver={() => userWorkspace.id === workspace.id && onMouseOver()}
        >
          <Icon
            className={`${styles.icon} ${userWorkspace.id === workspace.id && styles.active}`}
            id={workspace.id}
            color={workspace.meta.color}
            text={workspace.title.slice(0, 2)}
          />
          <div className={styles.context}>
            <span className={`${styles.workspaceTitle} ${userWorkspace.id === workspace.id && styles.active}`}>{workspace.title}</span>
            <span className={styles.departmentTitle}>{getCurrentDepartmentName(workspace)}</span>
          </div>
          {userWorkspace.id === workspace.id && (
            <FontAwesomeIcon className={styles.arrowIcon} icon={faChevronLeft} />
          )}
        </div>
      ))}
    </div>
  );
}

export default WorkspaceSelector;