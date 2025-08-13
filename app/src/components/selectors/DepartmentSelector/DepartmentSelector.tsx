import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { MouseEvent, useContext } from "react";
import { useNavigate, useParams } from "react-router";
import styles from './DepartmentSelector.module.scss';
import useCurrentPath from "hooks/useCurrentPath";
import { Department } from "generics/interfaces/models/department";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

interface DepartmentSelectorProps {
  className: string;
}

function DepartmentSelector({ className }: DepartmentSelectorProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const currentPath = useCurrentPath();
  const navigate = useNavigate();
  const params = useParams();

  const departmentId: number = Number(params.department);

  const handleDepartmentClick = (_: MouseEvent, id: number): void => {
    const path: string = `/workspaces/${userWorkspace.id}/departments/${id}`;
    const shouldReroute: boolean = path !== currentPath;
    shouldReroute && navigate(path);
  };

  return (
    <div className={`${styles.departmentSelector} ${className}`}>
      {userWorkspace.departments.map((department: Department) => (
        <div
          className={`${styles.department} ${department.id === departmentId && styles.active}`}
          key={department.id}
          onClick={(e: MouseEvent) => handleDepartmentClick(e, department.id)}
        >
          {department.id === departmentId && (
            <FontAwesomeIcon className={styles.starIcon} icon={faStar} />
          )}
          <span className={styles.title}>{department.title}</span>
        </div>
      ))}
    </div>
  );
}

export default DepartmentSelector;