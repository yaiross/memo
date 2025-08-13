import * as WorkspaceService from 'services/workspaces-service';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AppFormDef } from 'generics/types/form-types';
import { NewWorkspace } from "generics/interfaces/models/workspace";
import { FieldTypes } from "generics/enums/field-enums";

interface WorkspaceFormDef {
  title: string;
}

function useWorkspaceForm() {
  const navigate = useNavigate();
  const {
    control,
    formState: { isValid },
    handleSubmit,
  } = useForm<WorkspaceFormDef>();

  const form: AppFormDef<WorkspaceFormDef> = {
    title: {
      type: FieldTypes.INPUT,
      header: 'שם סביבה',
      name: 'title',
      rules: { required: true }
    },
  };

  const onSubmit = async (formValues: WorkspaceFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const newWorkspace: NewWorkspace = {
        title: formValues.title
      };
      const { data } = await WorkspaceService.createWorkspace(newWorkspace);
      navigate(`/workspaces/${data.id}`);
    } catch (e: any) {
      navigate('');
    }
  };

  return {
    form,
    control,
    onSubmit,
    handleSubmit
  };
}

export default useWorkspaceForm;