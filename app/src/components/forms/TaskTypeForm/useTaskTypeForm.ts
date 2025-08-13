import * as TaskTypesService from 'services/task-types-service';
import * as TagsService from 'services/tags-service';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import { AppFormDef } from 'generics/types/form-types';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { FieldTypes } from "generics/enums/field-enums";
import { TaskTypeFormProps } from "components/forms/TaskTypeForm/TaskTypeForm";
import { useParams } from "react-router-dom";
import useAPI from "hooks/useAPI";
import { Tag } from "generics/interfaces/models/tag";

interface TaskTypeFormDef {
  title: string;
  tagIds: number[];
}

function useTaskTypeForm({ taskType }: TaskTypeFormProps) {
  const editMode: boolean = Boolean(taskType);

  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);
  const params = useParams();
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit,
  } = useForm<TaskTypeFormDef>({
    defaultValues: editMode ?
      {
        title: taskType?.title,
        tagIds: taskType?.tags?.map((tag: Tag) => tag.id)
      } :
      {
        title: taskType?.title
      }
  });

  const departmentId: number = Number(params.department);
  const { response: { data: tags = [] } } = useAPI(() => TagsService.listTags(userWorkspace.id, departmentId));

  const form: AppFormDef<TaskTypeFormDef> = {
    title: {
      type: FieldTypes.INPUT,
      placeholder: 'סוג משימה',
      header: 'סוג משימה',
      name: 'title',
      rules: { required: true }
    },
    tagIds: {
      type: FieldTypes.MULTI_SELECT,
      name: 'tagIds',
      header: 'תגיות מקושרות',
      placeholder: 'תגיות מקושרות',
      rules: { required: false },
      options: tags.map((tag: Tag) => {
        return { value: tag.id, label: tag.title };
      })
    },
  };

  const onSubmit = async (formValues: TaskTypeFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const departmentId: number = Number(params.department);
      if (editMode && taskType) {
        await TaskTypesService.updateTaskType(userWorkspace.id, departmentId, taskType.id, formValues);
      } else {
        await TaskTypesService.createTaskType(userWorkspace.id, departmentId, formValues);
      }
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
}

export default useTaskTypeForm;