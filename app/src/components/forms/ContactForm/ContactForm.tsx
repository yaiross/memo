import styles from './ContactForm.module.scss';
import Icon from "components/general/Icon/Icon";
import Button from "components/general/Button/Button";
import useContactForm from "components/forms/ContactForm/useContactForm";
import FormField from "components/forms/utils/components/FormField/FormField";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";

function ContactForm() {
  const {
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
  } = useContactForm();

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.personalDataContainer}>
        <Icon className={styles.userIcon} id={user.mi} text={`${user.firstName[0]}${user.lastName[0]}`} dynamic={false} />
        <div className={styles.userNameAndId}>
          <h1>{userFullName}</h1>
          <div className={styles.userMi}>{user.mi}</div>
        </div>
      </div>

      <div className={styles.entry}>
        <div className={styles.contactPhone}>
          <FormField control={control} field={form.contactPhone} />
          {isPhoneValid && <FormField control={control} field={form.contactName} />}
        </div>
      </div>

      <div className={styles.entry}>
        <div className={styles.workspaceInfo}>
          <Icon className={styles.workspaceIcon} id={userWorkspace.id} text={userWorkspace.title.slice(0, 2)} dynamic={false} />
          <FormField control={control} field={form.workspace} />
        </div>
        <FormField control={control} field={form.department} />
      </div>

      <div className={styles.entry}>
        <FormField control={control} field={form.description} className={styles.description} />
      </div>

      <Button loading={isSubmitting} disabled={isSubmitting}>שלח</Button>

      {showSuccessState && (
        <div className={styles.submitConfirmation}>
          <span>נשלח בהצלחה!</span>
          <FontAwesomeIcon className={styles.submittedIcon} icon={faCheckCircle} />
        </div>
      )}
    </form>
  );
}

export default ContactForm;