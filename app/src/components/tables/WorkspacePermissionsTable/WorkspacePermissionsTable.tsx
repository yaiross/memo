import * as WorkspacesService from 'services/workspaces-service';
import * as StringHelpers from 'utils/string-helpers';
import { MouseEvent, ReactNode, useContext, useRef } from 'react';
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { WorkspaceUser } from "generics/interfaces/models/workspaceUser";
import { PERMISSIONS } from "generics/maps/permissions-maps";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { TableHeaderActionType } from "components/general/Table/utils/enums";
import DeleteForm from "components/forms/DeleteForm/DeleteForm";
import WorkspacePermissionForm from "components/forms/WorkspacePermissionForm/WorkspacePermissionForm";
import styles from '../utils/Tables.module.scss';
import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { TableName } from "generics/enums/tableName-enums";

function WorkspacePermissionsTable() {
  const { userWorkspace, isWorkspaceAdmin } = useContext(WorkspaceContext);
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);

  const tableRef = useRef<any>(null);

  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: TableName.WORKSPACE,
    tableName: TableName.WORK_PERMISSION,
  };

  const columns: TableColumn[] = [
    {
      name: 'user',
      title: 'משתמש',
      render: (workspaceUser: WorkspaceUser): ReactNode => {
        return workspaceUser.user.firstName + ' ' + workspaceUser.user.lastName;
      }
    },
    {
      name: 'permissionLevel',
      title: 'רמת הרשאה',
      render: (workspaceUser: WorkspaceUser): ReactNode => {
        return PERMISSIONS[workspaceUser.permissionLevel];
      }
    },
    {
      name: 'createdAt',
      title: 'תאריך יצירה',
      render: (workspaceUser: WorkspaceUser): ReactNode => {
        return StringHelpers.formatDate(workspaceUser.user.createdAt);
      }
    },
    {
      name: 'actions',
      title: 'פעולות',
      render: (workspaceUser: WorkspaceUser): ReactNode => (
        <div className={styles.actionsColumnContainer}>
          <Button delete disabled={!isWorkspaceAdmin} onClick={(e: MouseEvent) => handleDeleteClick(e, workspaceUser)}>
            <FontAwesomeIcon icon={faTrash} />
            <span>מחק</span>
          </Button>
          <Button disabled={!isWorkspaceAdmin} onClick={(e: MouseEvent) => handleUpdateClick(e, workspaceUser)}>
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
    disabled: !isWorkspaceAdmin,
    onClick: handleCreate
  }];

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  const api = (filter: APIFilter): Promise<Response<WorkspaceUser[]>> => {
    return WorkspacesService.listWorkspaceUsers(userWorkspace.id, filter);
  };

  function handleCreate(): void {
    handleOpenModal(<WorkspacePermissionForm />);
  }

  function handleUpdateClick(e: MouseEvent, workspaceUser: WorkspaceUser): void {
    e.stopPropagation();
    handleOpenModal(<WorkspacePermissionForm workspaceUser={workspaceUser} />);
  }

  function handleDeleteClick(e: MouseEvent, workspaceUser: WorkspaceUser): void {
    e.stopPropagation();
    handleOpenModal(
      <DeleteForm
        type='סוג משימה'
        name={`${workspaceUser.user.firstName} ${workspaceUser.user.lastName}`}
        onConfirm={() => handleDelete(workspaceUser)}
      />
    );
  }

  async function handleDelete(workspaceUser: WorkspaceUser): Promise<void> {
    try {
      await WorkspacesService.deleteWorkspaceUser(userWorkspace.id, workspaceUser.user.mi);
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
      canPerformClick={isWorkspaceAdmin}
    />
  );
}

export default WorkspacePermissionsTable;