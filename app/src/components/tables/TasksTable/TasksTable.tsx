import * as TasksService from 'services/tasks-service';
import * as StringHelpers from 'utils/string-helpers';
import { MouseEvent, ReactNode, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIFilter, Filter, FilterActions, Response } from 'generics/interfaces/api';
import { TableAction, TableColumn, TableHeaderAction, TableIdentifier } from 'components/general/Table/utils/interfaces';
import Table from 'components/general/Table/Table';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { Task, UpdateTask } from "generics/interfaces/models/task";
import StatusSelector from "components/general/StatusSelector/StatusSelector";
import { Contexts } from "generics/enums/context-enums";
import Icon from "components/general/Icon/Icon";
import styles from './TasksTable.module.scss';
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { User } from "generics/interfaces/models/user";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArchive, faClipboard, faHourglassHalf, faPen, faScroll, faStar, faTrash, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";
import { UserDepartment } from "generics/interfaces/models/department";
import { TableActionSubType, TableActionType, TableHeaderActionType } from "components/general/Table/utils/enums";
import { Tag } from "generics/interfaces/models/tag";
import { TaskLocations } from "generics/enums/task-enums";
import { tableColumnSize } from "generics/enums/tableColumnsSize-enums";
import DeleteForm from "components/forms/DeleteForm/DeleteForm";
import TaskForm from "components/forms/TaskForm/TaskForm";
import { TASK_LOCATIONS, TASK_PRIORITY } from "generics/maps/task-maps";
import { TableName } from "generics/enums/tableName-enums";

interface TasksTableProps {
  context: Contexts;
  className?: string;
}

function TasksTable({ context, className }: TasksTableProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const { department, canEditDepartment } = useContext(DepartmentContext);
  const { handleOpenModal, handleCloseModal } = useContext(ModalContext);
  const navigate = useNavigate();

  const [location, setLocation] = useState<TaskLocations>(TaskLocations.BOARD);

  const tableRef = useRef<any>(null);

  let departmentIdValue: string | number = department ? department.id : TableName.WORKSPACE;
  const tableIdentifier: TableIdentifier = {
    workspaceId: userWorkspace.id,
    departmentId: departmentIdValue,
    tableName: context,
  };

  const apis: Record<Contexts, (key: any) => any> = {
    [Contexts.WORKSPACE]: workspaceTasksApi,
    [Contexts.DEPARTMENT]: departmentTasksApi,
  };

  const headerActions: Record<Contexts, TableHeaderAction[] | undefined> = {
    [Contexts.WORKSPACE]: undefined,
    [Contexts.DEPARTMENT]: [{
      type: TableHeaderActionType.BUTTON,
      label: 'פתיחת משימה',
      disabled: !canEditDepartment,
      onClick: handleCreateTaskClick
    },
    {
      type: TableHeaderActionType.ICON,
      label: 'לוח',
      icon: faClipboard,
      className: location === TaskLocations.BOARD ? styles.active : undefined,
      onClick: handleBoardTabClick
    },
    {
      type: TableHeaderActionType.ICON,
      label: 'ארכיון',
      icon: faArchive,
      className: location === TaskLocations.ARCHIVE ? styles.active : undefined,
      onClick: handleArchiveTabClick
    },
    {
      type: TableHeaderActionType.ICON,
      label: 'עתידי',
      icon: faScroll,
      className: location === TaskLocations.BACKLOG ? styles.active : undefined,
      onClick: handleBacklogTabClick
    }]
  };

  const actions: Record<Contexts, TableAction<any>[] | undefined> = {
    [Contexts.WORKSPACE]: undefined,
    [Contexts.DEPARTMENT]: [{
      type: TableActionType.LIST,
      subType: TableActionSubType.STATIC,
      title: 'ערוך',
      icon: faPen,
      onClick: handleCreateTaskClick
    },
    {
      type: TableActionType.LIST,
      subType: TableActionSubType.STATIC,
      title: 'מחק',
      icon: faTrash,
      color: 'var(--error-color)',
      onClick: (_: MouseEvent, task: Task): void => (
        handleOpenModal(
          <DeleteForm
            type='משימה'
            name={task.title ?? '(אין כותרת)'}
            onConfirm={() => handleDeleteTaskClick(task)}
          />
        ))
    },
    ...[{
      type: TableActionType.LIST,
      subType: TableActionSubType.DYNAMIC,
      title: 'לוח',
      icon: faClipboard,
      onClick: handleBoardActionClick
    },
    {
      type: TableActionType.LIST,
      subType: TableActionSubType.DYNAMIC,
      title: 'ארכיון',
      icon: faArchive,
      onClick: handleArchiveActionClick
    },
    {
      type: TableActionType.LIST,
      subType: TableActionSubType.DYNAMIC,
      title: 'עתידי',
      icon: faScroll,
      onClick: handleBacklogActionClick
    }]].filter((action: TableAction<any>) => (
      Object.entries(TASK_LOCATIONS).find((location: [string, string]) => location[1] === action.title)?.[0] !== location)
    )
  };

  const columns: TableColumn[] = [
    {
      name: 'title',
      title: 'כותרת',
      render: (task: Task): ReactNode => {
        return StringHelpers.ellipsis(task.title, 65, 1);
      }
    },
    {
      name: 'status',
      title: 'סטטוס',
      width: tableColumnSize.SMALL,
      render: (task: Task): ReactNode => {
        return <StatusSelector value={task.status} edit={false} />;
      }
    },
    {
      name: 'dueDate',
      title: 'זמן נותר (ימים)',
      width: tableColumnSize.MEDIUM,
      render: (task: Task): ReactNode | undefined => {
        if (task.dueDate) {
          const difference: number = Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / 86_400_000);
          const isToday: boolean = new Date(task.dueDate).getDate() === new Date(Date.now()).getDate();
          const isPositive: boolean = difference > 0;

          return (
            <div className={styles.dueDateWrapper}>
              <FontAwesomeIcon icon={faHourglassHalf} />
              <span className={`${isToday ? styles.today : isPositive ? styles.positive : styles.negative}`}>
                {isToday ? 'היום' : `(${Math.abs(difference)}${isPositive ? '+' : '-'})`}
              </span>
            </div >
          );
        }
      }
    },
    {
      name: 'taskType',
      title: 'סוג',
      width: tableColumnSize.LARGE,
      render: (task: Task): ReactNode => (
        <div className={styles.taskType}>
          <FontAwesomeIcon className={styles.starIcon} icon={faStar} />
          <span>{task.taskType.title}</span>
        </div>
      )
    },
    {
      name: 'tags',
      title: 'תגיות',
      width: tableColumnSize.LARGE,
      render: (task: Task): ReactNode => {
        if (task.tags) {
          return (
            <div className={styles.tags}>
              {task.tags.map((tag: Tag, index: number) => (
                <span className={styles.tag} key={index}>{`# ${StringHelpers.ellipsis(tag.title, 20)}`}</span>
              ))}
            </div>
          );
        } else {
          return null;
        }
      }
    },
    {
      name: 'priority',
      title: 'עדיפות',
      width: tableColumnSize.SMALL,
      render: (task: Task): ReactNode => {
        return TASK_PRIORITY[task.priority];
      }
    }
  ];

  if (context === Contexts.WORKSPACE) {
    const departmentNameColumn: TableColumn = {
      name: 'department',
      title: 'תחום',
      width: tableColumnSize.LARGE,
      render: (task: Task): string => {
        return task.departmentTitle;
      }
    };
    columns.unshift(departmentNameColumn);
  }

  else if (context === Contexts.DEPARTMENT) {
    const departmentContextColumns: TableColumn[] = [
      {
        name: 'taskId',
        title: 'מספר משימה',
        width: tableColumnSize.SMALL,
        render: (task: Task): ReactNode => {
          return task.id;
        }
      },
      {
        name: 'assignee',
        title: 'אחריות',
        width: tableColumnSize.LARGE,
        filter: {
          type: 'text'
        },
        render: (task: Task): ReactNode => {
          const assignee: User | undefined = task.assignee;
          return (
            <>
              {assignee ? (
                <div className={styles.assigneeWrapper}>
                  <Icon
                    className={styles.userIcon}
                    id={assignee.mi}
                    text={`${assignee.firstName[0]}${assignee.lastName[0]}`}
                    dynamic={false}
                  />
                  <p>
                    {assignee.firstName}  {assignee.lastName}
                  </p>
                </div>

              ) : (
                <div className={styles.assigneeWrapper}>
                  <FontAwesomeIcon className={styles.userIcon} icon={faUserCircle} />
                  <p>אנונימי</p>
                </div>

              )}
            </>
          );
        }
      }
    ];
    columns.unshift(...departmentContextColumns);
  }

  const reFetch = (): void => {
    if (tableRef.current) {
      tableRef.current.reFetch();
    };
  };

  function departmentTasksApi(filter: APIFilter): Promise<Response<Task[]>> {
    (filter.filters as Filter[]).push({
      column: 'location',
      value: location,
      action: FilterActions.EQUALS,
    });
    return TasksService.listTasks(userWorkspace.id, department.id, filter);
  };

  function workspaceTasksApi(_: APIFilter): Promise<Response<Task[]>> | undefined {
    return new Promise((resolve, _) => {
      const tasks: Task[] = (userWorkspace.departments
        .map((department: UserDepartment) => department.overview.tasks
          .map((task: Task) => Object.assign(task, { department: { id: department.id, title: department.title } })))
        .flat());
      resolve({ data: tasks } as Response);
    });
  };

  function handleCreateTaskClick(_: any, task?: Task): void {
    handleOpenModal(<TaskForm task={task} />);
  };

  async function handleDeleteTaskClick(task: Task): Promise<void> {
    await TasksService.deleteTask(userWorkspace.id, department.id, task.id);
    handleCloseModal();
    reFetch();
  };

  function handleBoardTabClick(): void {
    setLocation(TaskLocations.BOARD);
  }

  function handleArchiveTabClick(): void {
    setLocation(TaskLocations.ARCHIVE);
  }

  function handleBacklogTabClick(): void {
    setLocation(TaskLocations.BACKLOG);
  }

  async function handleBoardActionClick(_: MouseEvent, row: any): Promise<void> {
    const task: Task = row;
    const update: UpdateTask = { location: TaskLocations.BOARD };
    await TasksService.updateTask(userWorkspace.id, department.id, task.id, update);
    reFetch();
  }

  async function handleArchiveActionClick(_: MouseEvent, row: any): Promise<void> {
    const task: Task = row;
    const update: UpdateTask = { location: TaskLocations.ARCHIVE };
    await TasksService.updateTask(userWorkspace.id, department.id, task.id, update);
    reFetch();
  }

  async function handleBacklogActionClick(_: MouseEvent, row: any): Promise<void> {
    const task: Task = row;
    const update: UpdateTask = { location: TaskLocations.BACKLOG };
    await TasksService.updateTask(userWorkspace.id, department.id, task.id, update);
    reFetch();
  }

  const handleTableClick = (_: MouseEvent, task: Task): void => {
    context === Contexts.WORKSPACE && navigate(`/workspaces/${userWorkspace.id}/departments/${task.departmentId}/tasks/${task.id}`);
    context === Contexts.DEPARTMENT && navigate(`/workspaces/${userWorkspace.id}/departments/${department.id}/tasks/${task.id}`);
  };

  return (
    <Table
      identifier={tableIdentifier}
      taskLocation={location}
      ref={tableRef}
      columns={columns}
      api={apis[context]}
      className={className}
      actions={actions[context]}
      headerActions={headerActions[context]}
      maxHeight={context === Contexts.WORKSPACE ? 500 : context === Contexts.DEPARTMENT ? 800 : undefined}
      onClick={handleTableClick}
    />
  );
}

export default TasksTable;