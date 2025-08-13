import * as OnboardingService from 'services/onboarding-service';
import { AppFormDef } from "generics/types/form-types";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { WorkspaceOnboardingData } from "generics/interfaces/onboarding";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { FieldTypes } from "generics/enums/field-enums";
import { NewDepartment } from "generics/interfaces/models/department";

interface WorkspaceOnboardingFormDef {
  departments: NewDepartment[];
}

function useWorkspaceOnboardingForm() {
  const { userWorkspace, isWorkspaceAdmin, fetchWorkspace } = useContext(WorkspaceContext);
  const navigate = useNavigate();
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit,
  } = useForm<WorkspaceOnboardingFormDef>();

  const form: AppFormDef<WorkspaceOnboardingFormDef> = {
    departments: {
      name: 'departments',
      header: 'תחומים',
      children: {
        title: {
          type: FieldTypes.INPUT,
          name: 'title',
          header: 'תחום',
          placeholder: 'תחום',
          rules: { required: true }
        }
      }
    }
  };

  const onSubmit = async (formValues: WorkspaceOnboardingFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const data: WorkspaceOnboardingData = { departments: formValues.departments.map((department) => ({ title: department.title })) };
      await OnboardingService.completeWorkspaceOnboarding(userWorkspace.id, data);

      fetchWorkspace();
      navigate('/');
    } catch (e: any) {
      console.log(e);
    }
  };

  return {
    form,
    control,
    isValid,
    isSubmitting,
    isWorkspaceAdmin,
    onSubmit,
    handleSubmit
  };
}

export default useWorkspaceOnboardingForm;