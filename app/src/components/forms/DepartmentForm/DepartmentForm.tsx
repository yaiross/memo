import { Department } from 'generics/interfaces/models/department';
import Button from 'components/general/Button/Button';
import styles from './DepartmentForm.module.scss';
import useDepartmentForm from "./useDepartmentForm";
import FormField from "components/forms/utils/components/FormField/FormField";

export interface CreateDepartmentFormProps {
  department?: Department;
}

function DepartmentForm({ department }: CreateDepartmentFormProps) {
  const {
    form,
    control,
    editMode,
    isSubmitting,
    onSubmit,
    handleSubmit
  } = useDepartmentForm({ department });

  return (
    <form className={styles.departmentForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField control={control} field={form.title} />

      <Button loading={isSubmitting} disabled={isSubmitting}>{`${editMode ? "ערוך" : "צור"} תחום`}</Button>
    </form>
  );
};

export default DepartmentForm;