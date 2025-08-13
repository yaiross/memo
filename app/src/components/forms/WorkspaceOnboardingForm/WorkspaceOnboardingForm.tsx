import styles from './WorkspaceOnboardingForm.module.scss';
import Button from "components/general/Button/Button";
import FieldRepeater from "components/forms/utils/components/FieldRepeater/FieldRepeater";
import FormField from "components/forms/utils/components/FormField/FormField";
import useWorkspaceOnboardingForm from "components/forms/WorkspaceOnboardingForm/useWorkspaceOnboardingForm";

function WorkspaceOnboardingForm() {
  const {
    form,
    control,
    isValid,
    isSubmitting,
    isWorkspaceAdmin,
    onSubmit,
    handleSubmit
  } = useWorkspaceOnboardingForm();

  return (
    <form className={styles.workspaceOnboardingForm} onSubmit={handleSubmit(onSubmit)}>
      {isWorkspaceAdmin ? (
        <>
          <h1>צור את התחומים הראשונים שלך</h1>

          <FieldRepeater control={control} field={form.departments} className={styles.departments}>
            <FormField control={control} field={form.departments.children.title} />
          </FieldRepeater>

          <Button loading={isSubmitting} disabled={!isValid || isSubmitting}>בוא נתחיל</Button>
        </>
      ) : (
        <>רק מנהל הסביבה יכול להתחל אותו</>
      )}
    </form>
  );
};

export default WorkspaceOnboardingForm;