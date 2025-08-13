import useSideBar from "layouts/components/SideBar/useSideBar";
import styles from './SideBar.module.scss';
import WorkspaceSelector from "components/selectors/WorkspaceSelector/WorkspaceSelector";
import DepartmentSelector from "components/selectors/DepartmentSelector/DepartmentSelector";
import madorLogoPng from 'assets/images/mador.png';
import hotamLogoPng from 'assets/images/hotam_small.png';
import Logo from "components/general/Logo/Logo";
import Dropdown from "components/general/Dropdown/Dropdown";

function SideBar() {
  const {
    dropdownOpen,
    hotamLogoLink,
    madorLogoLink,
    handleSidebarMouseOver,
    handleSidebarMouseLeave
  } = useSideBar();

  return (
    <div className={styles.sideBar} onMouseLeave={handleSidebarMouseLeave}>
      <div className={styles.workspaceSelectorWrapper}>
        <WorkspaceSelector onMouseOver={handleSidebarMouseOver} />
      </div>

      <div className={styles.brandLogos}>
        <Logo className={styles.madorLogo} src={madorLogoPng} outerUrl={madorLogoLink} />
        <Logo className={styles.hotamLogo} src={hotamLogoPng} outerUrl={hotamLogoLink} />
      </div>

      {dropdownOpen && (
        <Dropdown className={styles.dropdown}>
          <DepartmentSelector className={styles.selector} />
        </Dropdown>
      )}
    </div>
  );
}

export default SideBar;