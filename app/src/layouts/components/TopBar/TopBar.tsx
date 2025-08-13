import Breadcrumbs from "layouts/components/Breadcrumbs/Breadcrumbs";
import styles from './TopBar.module.scss';
import MemoLogoFull from 'assets/images/logo_full.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faGear, faQuestionCircle, faUserCircle, faUserTie, faStar, faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import useTopBar from "layouts/components/TopBar/useTopBar";
import { Notification } from "generics/interfaces/models/notification";
import NotificationCounter from "components/general/NotificationCounter/NotificationCounter";
import Logo from "components/general/Logo/Logo";
import Dropdown from "components/general/Dropdown/Dropdown";

function TopBar() {
  const {
    user,
    notifications,
    notificationCount,
    openNotifications,
    notificationUnseenCount,
    handleAdminPortalClick,
    handleWorkspaceTabClick,
    handleNotificationClick,
    handleNotificationsMouseEnter,
    handleNotificationsMouseLeave
  } = useTopBar();

  return (
    <div className={styles.topBar}>
      <div className={styles.rightNavigation}>
        <Logo className={styles.appLogo} src={MemoLogoFull} innerUrl={'/'} />
        <Breadcrumbs />
      </div>
      <div className={styles.leftNavigation}>
        <div className={styles.notificationsContainer} onMouseLeave={handleNotificationsMouseLeave}>
          <FontAwesomeIcon
            icon={faBell}
            onMouseEnter={handleNotificationsMouseEnter}
          />
          {notificationUnseenCount > 0 && <NotificationCounter count={notificationUnseenCount} />}
          {notificationCount > 0 && openNotifications && (
            <Dropdown className={styles.dropdown}>
              {notifications.map((notification: Notification) => (
                <div
                  className={styles.notification}
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <FontAwesomeIcon className={`${styles.starIcon} ${notification.seen && styles.seen}`} icon={faStar} />
                  <span className={`${styles.description} ${notification.seen && styles.seen}`}>{notification.description}</span>
                </div>
              ))}
            </Dropdown>
          )}
        </div>

        <FontAwesomeIcon icon={faCircleInfo} onClick={() => handleWorkspaceTabClick('about')} />
        <FontAwesomeIcon icon={faQuestionCircle} onClick={() => handleWorkspaceTabClick('contact')} />
        <FontAwesomeIcon icon={faGear} onClick={() => handleWorkspaceTabClick('settings')} />
        <FontAwesomeIcon icon={faUserCircle} onClick={() => handleWorkspaceTabClick('user')} />
        {user.isAdmin && <FontAwesomeIcon icon={faUserTie} onClick={handleAdminPortalClick} />}
      </div>
    </div>
  );
}

export default TopBar;