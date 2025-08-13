import * as WorkspacesService from 'services/workspaces-service';
import { useForm } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import { AppFormDef } from "generics/types/form-types";
import { UserContext } from "providers/UserProvider/UserProvider";
import { FieldOutputTypes, FieldTypes } from "generics/enums/field-enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { SelectFieldOption } from "components/fields/SelectField/SelectField";
import { UserDepartment } from "generics/interfaces/models/department";
import { NewTicket } from "generics/interfaces/models/ticket";

export interface ContactFormDef {
  contactPhone: string;
  contactName: string;
  workspace: string;
  department: number;
  description: string;
}

function useContactForm() {
  const { userWorkspace } = useContext(WorkspaceContext);
  const { user } = useContext(UserContext);

  const userFullName: string = user.firstName + " " + user.lastName;

  const {
    control,
    formState: { isValid, isSubmitting, isSubmitSuccessful },
    reset,
    handleSubmit
  } = useForm<ContactFormDef>({ defaultValues: { workspace: userWorkspace.title, contactName: userFullName } });

  const departmentOptions: SelectFieldOption[] | undefined = userWorkspace.departments
    .map((department: UserDepartment): SelectFieldOption => ({ value: department.id, label: department.title }));

  const [isPhoneValid, setIsPhoneValid] = useState<boolean>(false);
  const [showSuccessState, setShowSuccessState] = useState<boolean>(false);

  const form: AppFormDef<ContactFormDef> = {
    contactPhone: {
      type: FieldTypes.NUMBER,
      header: 'טלפון ליצירת קשר',
      placeholder: 'מספר טלפון',
      name: 'contactPhone',
      max: 10,
      outputType: FieldOutputTypes.STRING,
      rules: { required: false },
      onChange: (val) => handlePhoneChange(val)
    },
    contactName: {
      type: FieldTypes.INPUT,
      header: 'שם ליצירת קשר',
      placeholder: 'שם ליצירת קשר',
      name: 'contactName',
      rules: { required: false },
      value: userFullName
    },
    workspace: {
      type: FieldTypes.INPUT,
      placeholder: 'סביבה ',
      name: 'סביבה',
      header: 'סביבה',
      value: userWorkspace.title,
      disabled: true,
    },
    department: {
      type: FieldTypes.SELECT,
      placeholder: 'תחום',
      header: 'תחום',
      name: 'department',
      options: departmentOptions ?? [],
      rules: { required: false },
    },
    description: {
      type: FieldTypes.TEXT_AREA,
      placeholder: 'תיאור',
      header: 'תיאור',
      name: 'description',
      rules: { required: true }
    },
  };

  useEffect(() => {
    reset({ contactPhone: '', contactName: '', description: '' });
  }, [isSubmitSuccessful]);

  const handlePhoneChange = (value: any): void => {
    const isPhoneValid: boolean = value.length > 0;
    setIsPhoneValid(isPhoneValid);
  };

  const onSubmit = async (formValues: ContactFormDef): Promise<void> => {
    if (!isValid) return;

    try {
      const newTicket: NewTicket = {
        contactPhone: formValues.contactPhone,
        contactName: formValues.contactName,
        workspaceId: userWorkspace.id,
        departmentId: formValues.department,
        description: formValues.description
      };
      await WorkspacesService.createTicket(userWorkspace.id, newTicket);

      setShowSuccessState(true);
      setTimeout(() => {
        setShowSuccessState(false);
      }, 5000);
    } catch (e: any) {
      console.log(e);
    }
  };

  return {
    user,
    form,
    control,
    userFullName,
    isPhoneValid,
    isSubmitting,
    userWorkspace,
    showSuccessState,
    onSubmit,
    handleSubmit
  };
}

export default useContactForm;