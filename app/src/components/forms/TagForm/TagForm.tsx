import Button from "components/general/Button/Button";
import { Tag } from "generics/interfaces/models/tag";
import styles from './TagForm.module.scss';
import useTagForm from "components/forms/TagForm/useTagForm";
import FormField from "components/forms/utils/components/FormField/FormField";

export interface TagFormProps {
  tag?: Tag;
}

function TagForm({ tag }: TagFormProps) {
  const {
    form,
    control,
    editMode,
    isSubmitting,
    onSubmit,
    handleSubmit
  } = useTagForm({ tag });

  return (
    <form className={styles.tagForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField control={control} field={form.title} />

      <Button loading={isSubmitting} disabled={isSubmitting}>{`${editMode ? "ערוך" : "צור"} תגית`}</Button>
    </form>
  );
};

export default TagForm;