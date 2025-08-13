import * as DepartmentsService from 'services/departments-service';
import { useState, useEffect, useCallback, useContext } from "react";
import { useParams } from "react-router-dom";
import { UserDepartment } from "generics/interfaces/models/department";
import { Permissions } from "generics/enums/permissions-enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";

export interface DepartmentContextValue {
  department: UserDepartment;
  isDepartmentAdmin: boolean;
  canEditDepartment: boolean;
  fetchDepartment: () => Promise<void>;
}

function useDepartmentProvider() {
  const { userWorkspace } = useContext(WorkspaceContext);
  const { department: departmentId } = useParams();
  const { workspace: workspaceId } = useParams();

  const [department, setDepartment] = useState<UserDepartment | null>(null);
  const [renderNotFound, setRenderNotFound] = useState<boolean>(false);

  const isDepartmentAdmin: boolean = department?.permission === Permissions.ADMIN;
  const canEditDepartment: boolean = userWorkspace?.permission === Permissions.ADMIN || userWorkspace?.permission === Permissions.WRITE;

  useEffect(() => {
    fetchDepartment();
  }, [workspaceId, departmentId]);

  const fetchDepartment = useCallback(async (): Promise<void> => {
    if (workspaceId && departmentId) {
      const { data: department } = await DepartmentsService.getDepartment(Number(workspaceId), Number(departmentId));

      if (!department) {
        setRenderNotFound(true);
        return;
      }

      // Add user's permission to department
      const userDepartmentPermission: Permissions | undefined = userWorkspace.departments.find((department: UserDepartment) => department.id === Number(departmentId))?.permission;
      const userDepartment: UserDepartment = { ...department, permission: userDepartmentPermission as Permissions };
      setDepartment(userDepartment);
    }
  }, [workspaceId, departmentId]);

  return {
    department,
    renderNotFound,
    isDepartmentAdmin,
    canEditDepartment,
    fetchDepartment
  };
}

export default useDepartmentProvider;