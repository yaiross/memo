import Button from "components/general/Button/Button";
import { TaskType } from 'generics/interfaces/models/task-type';
import styles from './TaskTypeForm.module.scss';
import useTaskTypeForm from "./useTaskTypeForm";
import FormField from "components/forms/utils/components/FormField/FormField";

export interface TaskTypeFormProps {
  taskType?: TaskType;
}

function TaskTypeForm({ taskType }: TaskTypeFormProps) {
  const {
    form,
    control,
    editMode,
    isSubmitting,
    onSubmit,
    handleSubmit
  } = useTaskTypeForm({ taskType });

  return (
    <form className={styles.taskTypeForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField control={control} field={form.title} />
      <FormField control={control} field={form.tagIds} />
      <Button loading={isSubmitting} disabled={isSubmitting}>{`${editMode ? "ערוך" : "צור"} סוג משימה`}</Button>
    </form>
  );
};

export default TaskTypeForm;