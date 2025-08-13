import styles from 'components/forms/WorkspaceForm/WorkspaceForm.module.scss';
import Button from "components/general/Button/Button";
import useWorkspaceForm from "components/forms/WorkspaceForm/useWorkspaceForm";
import FormField from "components/forms/utils/components/FormField/FormField";

function WorkspaceForm() {
  const {
    form,
    control,
    onSubmit,
    handleSubmit
  } = useWorkspaceForm();

  return (
    <form className={styles.workspaceForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField control={control} field={form.title} />
      <Button>צור סביבה חדשה</Button>
    </form>
  );
}

export default WorkspaceForm;