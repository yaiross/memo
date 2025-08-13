import TicketsTable from "components/tables/TicketsTable/TicketsTable";
import styles from './TicketsPage.module.scss';

function TicketsPage() {
  return (
    <div className={styles.contactPage}>
      <h1>tickets</h1>
      <TicketsTable />
    </div>
  );
}

export default TicketsPage;