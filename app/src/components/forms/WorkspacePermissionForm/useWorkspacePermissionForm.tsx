import * as WorkspacesService from 'services/workspaces-service';
import * as DepartmentsService from 'services/departments-service';
import * as UsersService from 'services/users-service';
import * as ObjectHelpers from 'utils/object-helpers';
import { useContext, useEffect, useState } from 'react';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { DepartmentPermissionData, WorkspacePermissionData } from "generics/interfaces/permissions";
import { Permissions } from "generics/enums/permissions-enums";
import { Department } from "generics/interfaces/models/department";
import useAPI from "hooks/useAPI";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { WorkspacePermissionFormProps } from "components/forms/WorkspacePermissionForm/WorkspacePermissionForm";
import { FormSubmitEvent } from "generics/types/event-types";
import { UpdateWorkspaceUser, WorkspaceUser } from "generics/interfaces/models/workspaceUser";
import { PERMISSIONS } from "generics/maps/permissions-maps";
import { SelectFieldOption } from "components/fields/SelectField/SelectField";
import { Soldier } from "generics/interfaces/models/user";
import { AxiosError } from "axios";
import { HTTP_422_UNPROCESSABLE_ENTITY } from "services/utils/status-codes";
import { NotificationsContext } from "providers/NotificationsProvider/NotificationsProvider";

interface PermissionData {
  username: string;
  workspaceId: number;
  workspacePermissionLevel: Permissions;
  departmentId?: number;
  departmentPermissionLevel?: Permissions;
}

type PermissionFormData = Record<number, PermissionData>;

function useWorkspacePermissionForm({ workspaceUser }: WorkspacePermissionFormProps) {
  const { fetchNotifications } = useContext(NotificationsContext);
  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);

  const { response: { data: departments = [] } } = useAPI(() => DepartmentsService.listDepartments(userWorkspace.id));

  const [permissionFormData, setPermissionFormData] = useState<PermissionFormData>({} as PermissionFormData);
  const [miCheckSuccessful, setMiCheckSuccessful] = useState<boolean>(false);
  const [userMi, setUserMi] = useState<string>('');
  const [error, setError] = useState<string>('');

  const editMode: boolean = Boolean(workspaceUser);
  const canDeletePermission: boolean = Object.keys(permissionFormData).length >= 2;
  const defaultPermissionData: PermissionData = {
    username: '',
    workspaceId: userWorkspace.id,
    workspacePermissionLevel: Permissions.READ,
    departmentId: undefined,
    departmentPermissionLevel: Permissions.READ
  };
  const departmentOptions: SelectFieldOption[] = departments.map((department: Department) => (
    { value: department.id, label: department.title }
  ));
  const permissionOptions: SelectFieldOption[] = Object.values(Permissions).map((permission: Permissions) => (
    { value: permission, label: PERMISSIONS[permission] }
  ));

  useEffect(() => {
    if (editMode) {
      const existingPermission: PermissionData = {
        username: '',
        workspaceId: (workspaceUser as WorkspaceUser).workspaceId,
        workspacePermissionLevel: (workspaceUser as WorkspaceUser).permissionLevel
      };
      setUserMi(String((workspaceUser as WorkspaceUser).user.mi));
      setPermissionFormData({ [(workspaceUser as WorkspaceUser).user.mi]: existingPermission });
    }
  }, [workspaceUser]);

  useEffect(() => {
    if (userMi === '') {
      setPermissionFormData({});
    } else {
      const userMis: number[] = userMi.split(' ').map((val: string) => Number(val));
      const newFormData = userMis.reduce((accumulator: PermissionFormData, userMi: number) => {
        return Object.assign(accumulator, { [userMi]: defaultPermissionData });
      }, {});
      setPermissionFormData(newFormData);
    }
  }, [userMi]);

  const handleCheckMiClick = async (): Promise<void> => {
    try {
      const userMis: number[] = userMi.split(' ').map((val: string) => Number(val));
      const soldiers: (Soldier | undefined)[] = await Promise.all(userMis.map(async (mi: number): Promise<Soldier | undefined> => {
        try {
          const { data: soldier } = await UsersService.getSoldier(mi);
          const soldierExists: boolean = !ObjectHelpers.isEmpty(soldier);
          return soldierExists ? soldier : undefined;
        } catch (e: any) {
          return undefined;
        }
      }));

      const someSoldiersDontExist: boolean = soldiers.some((soldier: Soldier | undefined): boolean => soldier === undefined);
      setMiCheckSuccessful(!someSoldiersDontExist);

      if (someSoldiersDontExist) {
        // TODO: HANDLE
        throw '...';
      }

      const newFormData = userMis.reduce((accumulator: PermissionFormData, mi: number) => {
        let data = {};
        const soldier: Soldier | undefined = soldiers.find((soldier: Soldier | undefined) => soldier?.mi === mi);

        if (!soldier) {
          data = { [mi]: { ...permissionFormData[mi], username: '' } };
        } else {
          data = { [soldier.mi]: { ...permissionFormData[soldier.mi], username: `${soldier.firstName} ${soldier.lastName}` } };
        }

        return Object.assign(accumulator, data);
      }, {});
      setPermissionFormData(newFormData);
    } catch (e: any) {
      // TODO: HANDLE
    }
  };

  const handleTotalUserChange = (value: any): void => {
    setUserMi(value);
    setMiCheckSuccessful(false);
  };

  const handlePermissionDelete = (mi: number): void => {
    const userMiArray: string[] = userMi.split(' ');
    const miToDeleteIndex: number = userMiArray.indexOf(String(mi));
    userMiArray.splice(miToDeleteIndex, 1);
    const newUserMi: string = userMiArray.join(' ');
    setUserMi(newUserMi);
  };

  const handleWorkspacePermissionLevelChange = (mi: number, value: Permissions): void => {
    setPermissionFormData((prev: PermissionFormData) => {
      return { ...prev, [mi]: { ...prev[mi], workspacePermissionLevel: value } } as PermissionFormData;
    });
  };

  const handleDepartmentIdChange = (mi: number, value: number): void => {
    setPermissionFormData((prev: PermissionFormData) => {
      return { ...prev, [mi]: { ...prev[mi], departmentId: value } } as PermissionFormData;
    });
  };

  const handleDepartmentPermissionLevelChange = (mi: number, value: Permissions): void => {
    setPermissionFormData((prev: PermissionFormData) => {
      return { ...prev, [mi]: { ...prev[mi], departmentPermissionLevel: value } } as PermissionFormData;
    });
  };

  const handleSubmit = async (e: FormSubmitEvent): Promise<void> => {
    e.preventDefault();
    if (!miCheckSuccessful) return;

    try {
      let workspaceUserData: WorkspacePermissionData[] = [];
      let departmentUserData: DepartmentPermissionData[] = [];

      Object.keys(permissionFormData).forEach((key: string) => {
        const mi: number = Number(key);

        if (permissionFormData[mi].departmentId) {
          const departmentPermissionData: DepartmentPermissionData = {
            userId: mi,
            departmentId: permissionFormData[mi].departmentId,
            departmentPermissionLevel: permissionFormData[mi].departmentPermissionLevel
          };
          departmentUserData.push(departmentPermissionData);
        }

        const workspacePermissionData: WorkspacePermissionData = {
          workspacePermissionLevel: permissionFormData[mi].workspacePermissionLevel,
          userId: mi
        };
        workspaceUserData.push(workspacePermissionData);
      });

      if (editMode && workspaceUser) {
        const workspaceUserToEdit: WorkspacePermissionData = workspaceUserData[0];
        const updateWorkspaceUser: UpdateWorkspaceUser = { permissionLevel: workspaceUserToEdit.workspacePermissionLevel };
        await WorkspacesService.updateWorkspaceUser(userWorkspace.id, workspaceUserToEdit.userId, updateWorkspaceUser);
      } else {
        if (workspaceUserData.length >= 1) {
          await WorkspacesService.assignWorkspaceUser(userWorkspace.id, workspaceUserData);
        }
        if (departmentUserData.length >= 1) {
          await DepartmentsService.assignDepartmentUser(userWorkspace.id, departmentUserData);
        }
      }

      fetchNotifications();
      handleCloseModal();
    } catch (e: any) {
      const error = e as AxiosError;
      const statusCode: number | undefined = error?.response?.status;
      let errorMessage: string = '';

      if (statusCode === HTTP_422_UNPROCESSABLE_ENTITY) {
        errorMessage = 'שליחת מידע שגוי';
      } else {
        errorMessage = error?.message;
      }

      setError(errorMessage);
    }
  };

  return {
    error,
    userMi,
    editMode,
    userWorkspace,
    miCheckSuccessful,
    departmentOptions,
    permissionOptions,
    permissionFormData,
    canDeletePermission,
    handleSubmit,
    handleCheckMiClick,
    handleTotalUserChange,
    handlePermissionDelete,
    handleDepartmentIdChange,
    handleWorkspacePermissionLevelChange,
    handleDepartmentPermissionLevelChange
  };
}

export default useWorkspacePermissionForm;
