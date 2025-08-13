import styles from './AdminSideBar.module.scss';
import MemoLogoFull from 'assets/images/logo_full.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import useAdminSideBar from "layouts/components/AdminSideBar/useAdminSideBar";
import { faSolarPanel, faTicket, faEye, faDoorOpen } from '@fortawesome/free-solid-svg-icons';
import Logo from "components/general/Logo/Logo";

function AdminSideBar() {
  const {
    handleTabClick,
    navigateToHomePage,
  } = useAdminSideBar();

  return (
    <div className={styles.adminSideBar}>
      <Logo className={styles.appLogo} src={MemoLogoFull} innerUrl={'/'} />

      <div className={styles.linkContainer}>
        <div className={styles.link} onClick={() => handleTabClick('')}>
          <FontAwesomeIcon icon={faSolarPanel} />
          <span>control panel</span>
        </div>
        <div className={styles.link} onClick={() => handleTabClick('tickets')}>
          <FontAwesomeIcon icon={faTicket} />
          <span>tickets</span>
        </div>
        <div className={styles.link} onClick={() => handleTabClick('overview')}>
          <FontAwesomeIcon icon={faEye} />
          <span>overview</span>
        </div>
        <div className={styles.link} onClick={navigateToHomePage}>
          <FontAwesomeIcon icon={faDoorOpen} />
          <span>back to workspaces</span>
        </div>
      </div>
    </div>
  );
}

export default AdminSideBar;