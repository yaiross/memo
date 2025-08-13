import * as DepartmentsService from 'services/departments-service';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AppFormDef } from 'generics/types/form-types';
import { FieldTypes } from "generics/enums/field-enums";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { CreateDepartmentFormProps } from 'components/forms/DepartmentForm/DepartmentForm';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";

export interface DepartmentFormDef {
  title: string;
}

function useDepartmentForm({ department }: CreateDepartmentFormProps) {
  const { userWorkspace, fetchWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit
  } = useForm<DepartmentFormDef>({ defaultValues: { title: department?.title } });

  const editMode: boolean = Boolean(department);

  const form: AppFormDef<DepartmentFormDef> = {
    title: {
      type: FieldTypes.INPUT,
      header: 'תחום',
      placeholder: 'תחום',
      name: 'title',
      rules: { required: true },
    },
  };

  const onSubmit = async (formValues: DepartmentFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      if (editMode && department) {
        await DepartmentsService.updateDepartment(userWorkspace.id, department.id, formValues);
      } else {
        await DepartmentsService.createDepartment(userWorkspace.id, formValues);
      }
      fetchWorkspace();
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

export default useDepartmentForm;