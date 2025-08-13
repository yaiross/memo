import Button from "components/general/Button/Button";
import styles from 'components/forms/TaskForm/TaskForm.module.scss';
import useTaskForm from "components/forms/TaskForm/useTaskForm";
import { Task } from "generics/interfaces/models/task";
import FormField from "components/forms/utils/components/FormField/FormField";

export interface TaskFormProps {
  task?: Task;
}

function TaskForm({ task }: TaskFormProps) {
  const {
    form,
    control,
    editMode,
    isSubmitting,
    onSubmit,
    handleSubmit
  } = useTaskForm({ task });

  return (
    <form className={styles.taskForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField control={control} field={form.title} />

      <FormField control={control} field={form.dueDate} />

      <FormField control={control} field={form.taskType} />

      <FormField control={control} field={form.tags} />

      <FormField control={control} field={form.assignee} />

      <FormField control={control} field={form.location} />

      <FormField control={control} field={form.priority} />

      <FormField control={control} field={form.description} />

      <Button loading={isSubmitting} disabled={isSubmitting}>{`${editMode ? "ערוך" : "צור"} משימה`}</Button>
    </form>
  );
}

export default TaskForm;
