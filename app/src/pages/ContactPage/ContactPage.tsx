import styles from './ContactPage.module.scss';
import ContactForm from "components/forms/ContactForm/ContactForm";

function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <h1>נתקלת בבעיה? כתוב לנו!</h1>

      <ContactForm />

      <div className={styles.contactMessage}>
        <h1> מחפשים מידע בנוגע להרשאות או תפעול האתר?</h1>
        <h2> ניתן לפנות אליינו בדרכים חלופיות </h2>
        <div className={styles.contactInfo}>
          <a href="tel:5003389">500-3389</a>
          <a href="mailto:s9121640@iaf.idf.il">s9121640@iaf.idf.il</a>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;