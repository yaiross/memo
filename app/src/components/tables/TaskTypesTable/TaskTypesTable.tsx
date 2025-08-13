import * as TaskTypesService from 'services/task-types-service';
import * as StringHelpers from 'utils/string-helpers';
import { MouseEvent, ReactNode, useContext, useRef } from 'react';
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import DeleteForm from 'components/forms/DeleteForm/DeleteForm';
import { TaskType } from 'generics/interfaces/models/task-type';
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { TableHeaderActionType } from "components/general/Table/utils/enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import TaskTypeForm from "components/forms/TaskTypeForm/TaskTypeForm";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from './TaskType.module.scss';
import { Tag } from "generics/interfaces/models/tag";
import { TableName } from "generics/enums/tableName-enums";

function TaskTypesTable() {
  const { department, isDepartmentAdmin } = useContext(DepartmentContext);
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);
  const { userWorkspace } = useContext(WorkspaceContext);

  const tableRef = useRef<any>(null);

  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: department.id,
    tableName: TableName.DEP_TASK_TYPES,
  };

  const columns: TableColumn[] = [
    {
      name: 'title',
      title: 'סוג משימה'
    },
    {
      name: 'tags',
      title: 'תגיות מקושרות',
      render: (taskType: TaskType): ReactNode => {
        if (taskType.tags) {
          if (taskType.tags.length === 0) {
            return (
              <div className={styles.tags}>
                <span className={styles.noTags} > לא קיים </span>
              </div>);
          }
          return (
            <div className={styles.tags}>
              {taskType.tags.map((tag: Tag, index: number) => (
                <span className={styles.tag} key={index}>{`# ${StringHelpers.ellipsis(tag.title, 20)}`}</span>
              ))}
            </div>
          );
        } else {
          return (
            <div className={styles.tags}>
              <span className={styles.allTags} >הכל</span>
            </div>);
        }
      }
    },
    {
      name: 'actions',
      title: 'פעולות',
      render: (taskType: TaskType): ReactNode => (
        <div className={styles.actionsColumnContainer}>
          <Button delete disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleDeleteClick(e, taskType)}>
            <FontAwesomeIcon icon={faTrash} />
            <span>מחק</span>
          </Button>
          <Button disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleUpdateClick(e, taskType)}>
            <FontAwesomeIcon icon={faPencil} />
            <span>ערוך</span>
          </Button>
        </div>
      )
    }
  ];

  const headerActions: TableHeaderAction[] = [{
    type: TableHeaderActionType.BUTTON,
    label: 'סוג משימה חדשה',
    disabled: !isDepartmentAdmin,
    onClick: handleCreate
  }];

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  const api = (filter: APIFilter): Promise<Response<TaskType[]>> => {
    return TaskTypesService.listTaskTypes(userWorkspace.id, department.id, filter);
  };

  function handleCreate(): void {
    handleOpenModal(<TaskTypeForm />);
  }

  function handleUpdateClick(e: MouseEvent, taskType: TaskType): void {
    e.stopPropagation();
    handleOpenModal(<TaskTypeForm taskType={taskType} />);
  }

  function handleDeleteClick(e: MouseEvent, taskType: TaskType): void {
    e.stopPropagation();
    handleOpenModal(
      <DeleteForm
        type='סוג משימה'
        name={taskType.title}
        onConfirm={() => handleDelete(taskType)}
      />
    );
  }

  const handleDelete = async (taskType: TaskType): Promise<void> => {
    try {
      await TaskTypesService.deleteTaskType(userWorkspace.id, department.id, taskType.id);
      handleCloseModal();
      reFetch();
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
      canPerformClick={isDepartmentAdmin}
    />
  );
}

export default TaskTypesTable;