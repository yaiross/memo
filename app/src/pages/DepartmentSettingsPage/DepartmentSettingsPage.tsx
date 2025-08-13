import * as WorkspacesService from "../../services/workspaces-service";
import { FieldTypes, FileTypes } from "generics/enums/field-enums";
import { Directions } from "generics/enums/direction-enums";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { useContext } from "react";
import Button from "components/general/Button/Button";
import { AppFormDef } from "generics/types/form-types";
import { useForm } from "react-hook-form";
import styles from './DepartmentSettingsPage.module.scss';
import FormField from "components/forms/utils/components/FormField/FormField";

interface DepartmentSettingsPage {
  image: Blob;
}

function DepartmentSettingsPage() {
  const { userWorkspace, fetchWorkspace } = useContext(WorkspaceContext);
  const {
    control,
    formState: { isValid, isSubmitting },
    handleSubmit
  } = useForm<DepartmentSettingsPage>();

  const form: AppFormDef<DepartmentSettingsPage> = {
    image: {
      type: FieldTypes.FILE,
      header: 'תמונת סביבה',
      name: 'image',
      preview: true,
      fileType: FileTypes.IMAGE,
      direction: Directions.LEFT,
      rules: { required: false }
    }
  };

  const onSubmit = async (formValues: DepartmentSettingsPage): Promise<void> => {
    if (!isValid) return;

    try {
      const formData = new FormData();
      formData.append("image", formValues.image);
      await WorkspacesService.updateWorkspace(userWorkspace.id, formData as any);
      fetchWorkspace();
    } catch (e: any) {
      console.log(e);
    }
  };

  return (
    <div className={styles.departmentSettingsPage}>
      <h1 className={styles.header}>
        הגדרות סביבה
      </h1>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <FormField control={control} field={form.image} />
        <Button loading={isSubmitting} disabled={isSubmitting}>החל</Button>
      </form>
    </div>
  );
}

export default DepartmentSettingsPage;