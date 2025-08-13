import * as TasksService from 'services/tasks-service';
import * as TaskTypesService from 'services/task-types-service';
import * as TagsService from 'services/tags-service';
import * as DepartmentsService from 'services/departments-service';
import * as Validators from 'components/forms/utils/validators';
import { TaskType } from 'generics/interfaces/models/task-type';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { NewTask } from 'generics/interfaces/models/task';
import { AppFormDef } from 'generics/types/form-types';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import useAPI from "hooks/useAPI";
import { Tag } from "generics/interfaces/models/tag";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { FieldTypes } from "generics/enums/field-enums";
import { TaskFormProps } from "components/forms/TaskForm/TaskForm";
import { DepartmentUser } from "generics/interfaces/models/departmentUser";
import { SelectFieldOption } from "components/fields/SelectField/SelectField";
import { TaskLocations, TaskPriorities } from "generics/enums/task-enums";
import { NotificationsContext } from "providers/NotificationsProvider/NotificationsProvider";
import { TASK_LOCATIONS, TASK_PRIORITIES } from "generics/maps/task-maps";

interface TaskFormDef {
  title: string;
  taskType: number;
  tags: number[];
  assignee: number;
  description: string;
  location: TaskLocations;
  dueDate: Date;
  priority: number;
}

const MAX_TITLE_CHARS = 75;
const MAX_DESCRIPTION_CHARS = 750;
const MAX_TAGS = 3;

function useTaskForm({ task }: TaskFormProps) {
  const navigate = useNavigate();
  const params = useParams();
  const departmentId: number = Number(params.department);
  const editMode: boolean = Boolean(task);

  const { userWorkspace, fetchWorkspace } = useContext(WorkspaceContext);
  const { fetchNotifications } = useContext(NotificationsContext);
  const { handleCloseModal } = useContext(ModalContext);

  const { response: { data: taskTypes = [] } } = useAPI(() => TaskTypesService.listTaskTypes(userWorkspace.id, departmentId));
  const { response: { data: tags = [] } } = useAPI(() => TagsService.listTags(userWorkspace.id, departmentId));
  const { response: { data: departmentUsers = [] } } = useAPI(() => DepartmentsService.listDepartmentUsers(userWorkspace.id, departmentId));

  const [filteredTags, SetFilteredTags] = useState<Tag[]>([]);

  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit,
    watch,
  } = useForm<TaskFormDef>({
    defaultValues: editMode ?
      {
        title: task?.title,
        dueDate: task?.dueDate,
        taskType: task?.taskType.id,
        tags: task?.tags?.map((tag: Tag) => tag.id),
        assignee: task?.assignee?.mi,
        location: task?.location,
        description: task?.description,
        priority: task?.priority
      } :
      {
        location: TaskLocations.BOARD,
        priority: 1
      }
  });

  const selectedTaskTypeId = watch("taskType");
  useEffect(() => {
    if (!selectedTaskTypeId) {
      SetFilteredTags([...tags]);
    }
    else {
      const taskType = taskTypes.find(taskType => taskType.id === selectedTaskTypeId);
      if (taskType?.tags) {
        const filteredTags = tags.filter((originalTag) => {
          return taskType?.tags?.some(filteredTag => originalTag.id === filteredTag.id);
        });
        SetFilteredTags(filteredTags);
      }
      else {
        SetFilteredTags([...tags]);
      }
    }
  }, [tags, selectedTaskTypeId]);

  const form: AppFormDef<TaskFormDef> = {
    title: {
      type: FieldTypes.INPUT,
      header: 'כותרת',
      placeholder: 'כותרת',
      name: 'title',
      rules: { required: true, validate: (val) => Validators.charsValidator(val, MAX_TITLE_CHARS) }
    },
    taskType: {
      type: FieldTypes.SELECT,
      name: 'taskType',
      header: 'סוג משימה',
      placeholder: 'סוג משימה',
      rules: { required: true },
      includeNone: false,
      options: taskTypes.map((taskType: TaskType) => {
        return { value: taskType.id, label: taskType.title };
      }),
    },
    tags: {
      type: FieldTypes.MULTI_SELECT,
      name: 'tags',
      header: 'תגיות',
      placeholder: 'תגיות',
      rules: { required: false, validate: (val) => Validators.tagsValidator(val, MAX_TAGS) },
      options: filteredTags.map((tag: Tag) => {
        return { value: tag.id, label: tag.title };
      })
    },
    assignee: {
      type: FieldTypes.SELECT,
      name: 'assignee',
      header: 'אחריות',
      placeholder: 'אחריות',
      rules: { required: false },
      options: departmentUsers.map((departmentUser: DepartmentUser): SelectFieldOption => {
        return { value: departmentUser.user.mi, label: `${departmentUser.user.firstName} ${departmentUser.user.lastName}` };
      })
    },
    location: {
      type: FieldTypes.SELECT,
      header: 'שלח אל',
      placeholder: 'שלח אל',
      name: 'location',
      includeNone: false,
      value: TaskLocations.BOARD,
      rules: { required: true },
      options: Object.values(TaskLocations).map((location: string) => {
        return { value: location, label: TASK_LOCATIONS[location as TaskLocations] };
      })
    },
    priority: {
      type: FieldTypes.SELECT,
      header: 'עדיפות',
      placeholder: 'עדיפות',
      name: 'priority',
      includeNone: false,
      value: 1,
      rules: { required: true },
      options: Object.values(TaskPriorities).map((priority: string) => {
        return { value: TASK_PRIORITIES[priority as TaskPriorities], label: priority };
      })
    },
    description: {
      type: FieldTypes.TEXT_AREA,
      header: 'תיאור המשימה',
      placeholder: 'תיאור המשימה',
      name: 'description',
      rules: { required: false, validate: (val) => Validators.charsValidator(val, MAX_DESCRIPTION_CHARS) },
      autoResize: true
    },
    dueDate: {
      type: FieldTypes.DATE,
      header: 'תאריך יעד ',
      placeholder: 'תיאור יעד ',
      name: 'dueDate',
      rules: { required: false }
    }
  };

  const onSubmit = async (formValues: TaskFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const newOrUpdateTask: NewTask = {
        title: formValues.title,
        taskTypeId: formValues.taskType,
        tagIds: formValues.tags,
        assigneeId: formValues.assignee,
        description: formValues.description,
        location: formValues.location,
        priority: formValues.priority,
        dueDate: formValues.dueDate
      };

      if (editMode && task) {
        await TasksService.updateTask(userWorkspace.id, departmentId, task.id, newOrUpdateTask);
      } else {
        const { data: task } = await TasksService.createTask(userWorkspace.id, departmentId, newOrUpdateTask);
        navigate(`/workspaces/${userWorkspace.id}/departments/${departmentId}/tasks/${task.id}`);
      }

      fetchWorkspace();
      fetchNotifications();
      handleCloseModal();
    } catch (e: any) {
      console.log(e);
    }
  };

  return {
    form,
    control,
    editMode,
    isSubmitting,
    onSubmit,
    handleSubmit
  };
};

export default useTaskForm;