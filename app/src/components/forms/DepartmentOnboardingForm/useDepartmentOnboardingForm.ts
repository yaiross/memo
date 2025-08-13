import * as OnboardingService from 'services/onboarding-service';
import { AppFormDef } from "generics/types/form-types";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { DepartmentOnboardingData } from "generics/interfaces/onboarding";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { FieldTypes } from "generics/enums/field-enums";
import { NewTaskType } from "generics/interfaces/models/task-type";
import { NewTag } from "generics/interfaces/models/tag";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";

interface DepartmentOnboardingFormDef {
  taskTypes: NewTaskType[];
  tags: NewTag[];
}

function useDepartmentOnboardingForm() {
  const { department, isDepartmentAdmin, fetchDepartment } = useContext(DepartmentContext);
  const { userWorkspace } = useContext(WorkspaceContext);
  const navigate = useNavigate();
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit,
  } = useForm<DepartmentOnboardingFormDef>();

  const form: AppFormDef<DepartmentOnboardingFormDef> = {
    taskTypes: {
      name: 'taskTypes',
      header: 'סוגי משימות',
      children: {
        title: {
          type: FieldTypes.INPUT,
          name: 'title',
          header: 'סוג משימה',
          placeholder: 'סוג משימה',
          rules: { required: true }
        }
      }
    },
    tags: {
      name: 'tags',
      header: 'תגיות',
      children: {
        title: {
          type: FieldTypes.INPUT,
          name: 'title',
          header: 'תגית',
          placeholder: 'תגית',
          rules: { required: false }
        }
      }
    }
  };

  const onSubmit = async (formValues: DepartmentOnboardingFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const data: DepartmentOnboardingData = {
        taskTypes: formValues.taskTypes.map((taskType) => ({ title: taskType.title })),
        tags: formValues.tags.map((tag) => ({ title: tag.title }))
      };

      // Remove tags if undefined, because they are optional
      data.tags = data.tags?.filter((tag: NewTag) => tag.title);

      await OnboardingService.completeDepartmentOnboarding(userWorkspace.id, department.id, data);

      fetchDepartment();
      navigate(`/workspaces/${userWorkspace.id}/departments/${department.id}`);
    } catch (e: any) {
      console.log(e);
    }
  };

  return {
    form,
    isValid,
    control,
    isSubmitting,
    isDepartmentAdmin,
    onSubmit,
    handleSubmit
  };
}

export default useDepartmentOnboardingForm;