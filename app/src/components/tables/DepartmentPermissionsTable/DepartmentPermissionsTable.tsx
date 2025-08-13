import * as DepartmentsService from 'services/departments-service';
import * as StringHelpers from 'utils/string-helpers';
import { MouseEvent, ReactNode, useContext, useRef } from 'react';
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { PERMISSIONS } from "generics/maps/permissions-maps";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { TableHeaderActionType } from "components/general/Table/utils/enums";
import DeleteForm from "components/forms/DeleteForm/DeleteForm";
import DepartmentPermissionForm from "components/forms/DepartmentPermissionForm/DepartmentPermissionForm";
import { DepartmentUser } from "generics/interfaces/models/departmentUser";
import styles from '../utils/Tables.module.scss';
import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import { TableName } from "generics/enums/tableName-enums";

function DepartmentPermissionsTable() {
  const { department, isDepartmentAdmin } = useContext(DepartmentContext);
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);
  const { userWorkspace } = useContext(WorkspaceContext);

  const tableRef = useRef<any>(null);

  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: department.id,
    tableName: TableName.DEP_PERMISSION,
  };

  const columns: TableColumn[] = [
    {
      name: 'user',
      title: 'משתמש',
      render: (departmentUser: DepartmentUser): ReactNode => {
        return departmentUser.user.firstName + ' ' + departmentUser.user.lastName;
      }
    },
    {
      name: 'permissionLevel',
      title: 'רמת הרשאה',
      render: (departmentUser: DepartmentUser): ReactNode => {
        return PERMISSIONS[departmentUser.permissionLevel];
      }
    },
    {
      name: 'createdAt',
      title: 'תאריך יצירה',
      render: (departmentUser: DepartmentUser): ReactNode => {
        return StringHelpers.formatDate(departmentUser.user.createdAt);
      }
    },
    {
      name: 'actions',
      title: 'פעולות',
      render: (departmentUser: DepartmentUser): ReactNode => (
        <div className={styles.actionsColumnContainer}>
          <Button delete disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleDeleteClick(e, departmentUser)}>
            <FontAwesomeIcon icon={faTrash} />
            <span>מחק</span>
          </Button>
          <Button disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleUpdateClick(e, departmentUser)}>
            <FontAwesomeIcon icon={faPencil} />
            <span>ערוך</span>
          </Button>
        </div>
      )
    }
  ];

  const headerActions: TableHeaderAction[] = [{
    type: TableHeaderActionType.BUTTON,
    label: 'הרשאה חדשה',
    disabled: !isDepartmentAdmin,
    onClick: handleCreate
  }];

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  const api = (filter: APIFilter): Promise<Response<DepartmentUser[]>> => {
    return DepartmentsService.listDepartmentUsers(userWorkspace.id, department.id, filter);
  };

  function handleCreate(): void {
    handleOpenModal(
      <DepartmentPermissionForm />
    );
  }

  function handleUpdateClick(e: MouseEvent, departmentUser: DepartmentUser): void {
    e.stopPropagation();
    handleOpenModal(
      <DepartmentPermissionForm departmentUser={departmentUser} />
    );
  }

  function handleDeleteClick(e: MouseEvent, departmentUser: DepartmentUser): void {
    e.stopPropagation();
    handleOpenModal(
      <DeleteForm
        type='סוג משימה'
        name={`${departmentUser.user.firstName} ${departmentUser.user.lastName}`}
        onConfirm={() => handleDelete(departmentUser)}
      />
    );
  }

  async function handleDelete(departmentUser: DepartmentUser): Promise<void> {
    try {
      await DepartmentsService.deleteDepartmentUser(userWorkspace.id, department.id, departmentUser.user.mi);
      handleCloseModal();
      reFetch();
    } catch (e: any) {
      console.log(e);
    }
  }

  return (
    <Table
      identifier={tableIdentifier}
      api={api}
      ref={tableRef}
      maxHeight={800}
      columns={columns}
      headerActions={headerActions}
      onClick={handleUpdateClick}
      canPerformClick={isDepartmentAdmin}
    />
  );
}

export default DepartmentPermissionsTable;