import * as DepartmentsService from 'services/departments-service';
import { MouseEvent, ReactNode, useContext, useRef } from 'react';
import { formatDate } from 'utils/string-helpers';
import DeleteForm from 'components/forms/DeleteForm/DeleteForm';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import { Department } from 'generics/interfaces/models/department';
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { TableHeaderActionType } from "components/general/Table/utils/enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import DepartmentForm from "components/forms/DepartmentForm/DepartmentForm";
import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from '../utils/Tables.module.scss';
import { TableName } from "generics/enums/tableName-enums";

function DepartmentsTable() {
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);
  const { userWorkspace, canEditWorkspace, isWorkspaceAdmin, fetchWorkspace } = useContext(WorkspaceContext);

  const tableRef = useRef<any>(null);

  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: TableName.DEPARTMENT,
    tableName: TableName.DEPARTMENT,
  };

  const columns: TableColumn[] = [
    {
      name: 'title',
      title: 'תחום'
    },
    {
      name: 'createdAt',
      title: 'תאריך פתיחה',
      render: (department: Department): string => {
        return formatDate(department.createdAt);
      }
    },
    {
      name: 'actions',
      title: 'פעולות',
      render: (department: Department): ReactNode => (
        <div className={styles.actionsColumnContainer}>
          <Button delete disabled={!isWorkspaceAdmin} onClick={(e: MouseEvent) => handleDeleteClick(e, department)}>
            <FontAwesomeIcon icon={faTrash} />
            <span>מחק</span>
          </Button>
          <Button disabled={!canEditWorkspace} onClick={(e: MouseEvent) => handleUpdateClick(e, department)}>
            <FontAwesomeIcon icon={faPencil} />
            <span>ערוך</span>
          </Button>
        </div>
      )
    }
  ];

  const headerActions: TableHeaderAction[] = [{
    type: TableHeaderActionType.BUTTON,
    label: 'תחום חדש',
    disabled: !canEditWorkspace,
    onClick: handleCreate
  }];

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  const api = (filter: APIFilter): Promise<Response<Department[]>> => {
    return DepartmentsService.listDepartments(userWorkspace.id, filter);
  };

  function handleCreate(): void {
    handleOpenModal(<DepartmentForm />);
  }

  function handleUpdateClick(e: MouseEvent, department: Department): void {
    e.stopPropagation();
    handleOpenModal(<DepartmentForm department={department} />);
  }

  function handleDeleteClick(e: MouseEvent, department: Department): void {
    e.stopPropagation();
    handleOpenModal(
      <DeleteForm
        type='תחום'
        name={department.title}
        onConfirm={() => handleDelete(department)}
      />
    );
  }

  const handleDelete = async (department: Department): Promise<void> => {
    try {
      await DepartmentsService.deleteDepartment(userWorkspace.id, department.id);
      handleCloseModal();
      reFetch();
      await fetchWorkspace();
    } catch (e: any) {
      console.log(e);
    }
  };

  return (
    <Table
      identifier={tableIdentifier}
      api={api}
      ref={tableRef}
      maxHeight={800}
      columns={columns}
      headerActions={headerActions}
      onClick={handleUpdateClick}
      canPerformClick={canEditWorkspace}
    />
  );
}

export default DepartmentsTable;