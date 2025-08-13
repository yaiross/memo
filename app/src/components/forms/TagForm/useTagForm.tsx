import * as TagService from 'services/tags-service';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import { AppFormDef } from 'generics/types/form-types';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { FieldTypes } from "generics/enums/field-enums";
import { TagFormProps } from "components/forms/TagForm/TagForm";
import { useParams } from "react-router-dom";

interface TaskTypeFormDef {
  title: string;
}

function useTagForm({ tag }: TagFormProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);
  const params = useParams();
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit,
  } = useForm<TaskTypeFormDef>({ defaultValues: { title: tag?.title } });

  const editMode: boolean = Boolean(tag);

  const form: AppFormDef<TaskTypeFormDef> = {
    title: {
      type: FieldTypes.INPUT,
      placeholder: 'תגית',
      header: 'תגית',
      name: 'title',
      rules: { required: true }
    }
  };

  const onSubmit = async (formValues: TaskTypeFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const departmentId: number = Number(params.department);
      if (editMode && tag) {
        await TagService.updateTag(userWorkspace.id, departmentId, tag.id, formValues);
      } else {
        await TagService.createTag(userWorkspace.id, departmentId, formValues);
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

export default useTagForm;