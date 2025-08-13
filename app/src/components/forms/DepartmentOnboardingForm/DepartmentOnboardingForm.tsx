import styles from './DepartmentOnboardingForm.module.scss';
import Button from "components/general/Button/Button";
import FieldRepeater from "components/forms/utils/components/FieldRepeater/FieldRepeater";
import FormField from "components/forms/utils/components/FormField/FormField";
import useDepartmentOnboardingForm from "components/forms/DepartmentOnboardingForm/useDepartmentOnboardingForm";

function DepartmentOnboardingForm() {
  const {
    form,
    isValid,
    control,
    isSubmitting,
    isDepartmentAdmin,
    onSubmit,
    handleSubmit
  } = useDepartmentOnboardingForm();

  return (
    <form className={styles.departmentOnboardingForm} onSubmit={handleSubmit(onSubmit)}>
      {isDepartmentAdmin ? (
        <>
          <h1>צור את סוגי המשימות ואת התגיות הראשונים שלך</h1>

          <div className={styles.onboardingFields}>
            <FieldRepeater control={control} field={form.taskTypes} className={styles.departments}>
              <FormField control={control} field={form.taskTypes.children.title} />
            </FieldRepeater>

            <FieldRepeater control={control} field={form.tags} className={styles.departments}>
              <FormField control={control} field={form.tags.children.title} />
            </FieldRepeater>
          </div>

          <Button loading={isSubmitting} disabled={!isValid || isSubmitting}>בוא נתחיל</Button>
        </>
      ) : (
        <>רק מנהל התחום יכול להתחל אותו</>
      )}
    </form>
  );
};

export default DepartmentOnboardingForm;