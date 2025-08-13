import * as TagsService from 'services/tags-service';
import { MouseEvent, ReactNode, useContext, useRef } from 'react';
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import DeleteForm from 'components/forms/DeleteForm/DeleteForm';
import { APIFilter, Response } from 'generics/interfaces/api';
import { TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { TableHeaderActionType } from "components/general/Table/utils/enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import TagForm from "components/forms/TagForm/TagForm";
import { Tag } from "generics/interfaces/models/tag";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import styles from '../utils/Tables.module.scss';
import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { TableName } from "generics/enums/tableName-enums";

function TagsTable() {
  const { department, isDepartmentAdmin } = useContext(DepartmentContext);
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);
  const { userWorkspace } = useContext(WorkspaceContext);

  const tableRef = useRef<any>(null);

  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: department.id,
    tableName: TableName.DEP_TAGS,
  };

  const columns: TableColumn[] = [
    {
      name: 'title',
      title: 'תגית'
    },
    {
      name: 'actions',
      title: 'פעולות',
      render: (tag: Tag): ReactNode => (
        <div className={styles.actionsColumnContainer}>
          <Button delete disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleDeleteClick(e, tag)}>
            <FontAwesomeIcon icon={faTrash} />
            <span>מחק</span>
          </Button>
          <Button disabled={!isDepartmentAdmin} onClick={(e: MouseEvent) => handleUpdateClick(e, tag)}>
            <FontAwesomeIcon icon={faPencil} />
            <span>ערוך</span>
          </Button>
        </div>
      )
    }
  ];

  const headerActions: TableHeaderAction[] = [{
    type: TableHeaderActionType.BUTTON,
    label: 'תג חדש',
    disabled: !isDepartmentAdmin,
    onClick: handleCreate
  }];

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  const api = (filter: APIFilter): Promise<Response<Tag[]>> => {
    return TagsService.listTags(userWorkspace.id, department.id, filter);
  };

  function handleCreate(): void {
    handleOpenModal(<TagForm />);
  }

  function handleUpdateClick(e: MouseEvent, tag: Tag): void {
    e.stopPropagation();
    handleOpenModal(<TagForm tag={tag} />);
  }

  function handleDeleteClick(e: MouseEvent, tag: Tag): void {
    e.stopPropagation();
    handleOpenModal(
      <DeleteForm
        type='תגית'
        name={tag.title}
        onConfirm={() => handleDelete(tag)}
      />
    );
  }

  async function handleDelete(tag: Tag): Promise<void> {
    try {
      await TagsService.deleteTag(userWorkspace.id, department.id, tag.id);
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

export default TagsTable;