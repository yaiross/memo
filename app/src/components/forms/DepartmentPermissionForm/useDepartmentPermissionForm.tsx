import * as DepartmentsService from 'services/departments-service';
import * as UsersService from 'services/users-service';
import * as ObjectHelpers from 'utils/object-helpers';
import useAPI from "hooks/useAPI";
import { AxiosError } from "axios";
import { useContext, useEffect, useState } from 'react';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { DepartmentPermissionData } from "generics/interfaces/permissions";
import { Permissions } from "generics/enums/permissions-enums";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { FormSubmitEvent } from "generics/types/event-types";
import { DepartmentUser, UpdateDepartmentUser } from "generics/interfaces/models/departmentUser";
import { DepartmentPermissionFormProps } from "components/forms/DepartmentPermissionForm/DepartmentPermissionForm";
import { useParams } from "react-router-dom";
import { PERMISSIONS } from "generics/maps/permissions-maps";
import { SelectFieldOption } from "components/fields/SelectField/SelectField";
import { Soldier } from "generics/interfaces/models/user";
import { HTTP_422_UNPROCESSABLE_ENTITY } from "services/utils/status-codes";
import { NotificationsContext } from "providers/NotificationsProvider/NotificationsProvider";

interface PermissionData {
  username: string;
  departmentId: number;
  departmentPermissionLevel: Permissions;
}

type PermissionFormData = Record<number, PermissionData>;

function useDepartmentPermissionForm({ departmentUser }: DepartmentPermissionFormProps) {
  const { fetchNotifications } = useContext(NotificationsContext);
  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);
  const params = useParams();

  const departmentId: number = Number(params.department);
  const { response: { data: department } } = useAPI(() => DepartmentsService.getDepartment(userWorkspace.id, departmentId));

  const [permissionFormData, setPermissionFormData] = useState({} as PermissionFormData);
  const [miCheckSuccessful, setMiCheckSuccessful] = useState<boolean>(false);
  const [userMi, setUserMi] = useState<string>('');
  const [error, setError] = useState<string>('');

  const editMode: boolean = Boolean(departmentUser);
  const canDeletePermission: boolean = Object.keys(permissionFormData).length >= 2;
  const defaultPermissionData: PermissionData = {
    username: '',
    departmentId: departmentId,
    departmentPermissionLevel: Permissions.READ
  };
  const permissionOptions: SelectFieldOption[] = Object.values(Permissions).map((permission: Permissions): SelectFieldOption => (
    { value: permission, label: PERMISSIONS[permission] }
  ));

  useEffect(() => {
    if (editMode) {
      const existingPermission: PermissionData = {
        username: '',
        departmentId: (departmentUser as DepartmentUser).workspaceId,
        departmentPermissionLevel: (departmentUser as DepartmentUser).permissionLevel
      };
      setUserMi(String((departmentUser as DepartmentUser).user.mi));
      setPermissionFormData({ [(departmentUser as DepartmentUser).user.mi]: existingPermission });
    }
  }, [departmentUser]);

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
    const userMis: number[] = userMi.split(' ').map((val: string) => Number(val));
    const soldiers: (Soldier | undefined)[] = await Promise.all(userMis.map(async (mi: number): Promise<Soldier | undefined> => {
      try {
        const { data: soldier } = await UsersService.getSoldier(mi);
        const soldierExists: boolean = !ObjectHelpers.isEmpty(soldier);
        setMiCheckSuccessful(soldierExists);
      } catch (e: any) {
        return undefined;
      }
    }));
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

  const handleDepartmentPermissionLevelChange = (mi: number, value: Permissions): void => {
    setPermissionFormData((prev: PermissionFormData) => {
      return { ...prev, [mi]: { ...prev[mi], departmentPermissionLevel: value } } as PermissionFormData;
    });
  };

  const handleSubmit = async (e: FormSubmitEvent): Promise<void> => {
    e.preventDefault();
    if (!miCheckSuccessful) return;

    try {
      let departmentUserData: DepartmentPermissionData[] = [];

      Object.keys(permissionFormData).forEach((key: string) => {
        const mi: number = Number(key);
        const departmentPermissionData: DepartmentPermissionData = {
          userId: mi,
          departmentId: permissionFormData[mi].departmentId,
          departmentPermissionLevel: permissionFormData[mi].departmentPermissionLevel
        };
        departmentUserData.push(departmentPermissionData);
      });

      if (editMode && departmentUser) {
        const departmentUserToEdit: DepartmentPermissionData = departmentUserData[0];
        const updateDepartmentUser: UpdateDepartmentUser = {
          permissionLevel: departmentUserToEdit.departmentPermissionLevel as Permissions
        };
        await DepartmentsService.updateDepartmentUser(userWorkspace.id, department.id, departmentUserToEdit.userId, updateDepartmentUser);
      } else {
        await DepartmentsService.assignDepartmentUser(userWorkspace.id, departmentUserData);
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
    department,
    miCheckSuccessful,
    permissionOptions,
    permissionFormData,
    canDeletePermission,
    handleSubmit,
    handleCheckMiClick,
    handleTotalUserChange,
    handlePermissionDelete,
    handleDepartmentPermissionLevelChange
  };
}

export default useDepartmentPermissionForm;
