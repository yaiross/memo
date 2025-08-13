import useBreadcrumbs from "layouts/components/Breadcrumbs/useBreadcrumbs";
import styles from './Breadcrumbs.module.scss';

function Breadcrumbs() {
  const { breadcrumbs, handleCrumbClick } = useBreadcrumbs();

  return (
    <div className={styles.breadcrumbs}>
      {breadcrumbs.map((crumb: string, index: number) => {
        const isCurrentCrumb: boolean = index === breadcrumbs.length - 1;
        return (
          <div className={styles.crumb} key={index}>
            <a
              className={`${isCurrentCrumb ? styles.static : styles.dynamic}`}
              onClick={() => handleCrumbClick(crumb)}>
              {crumb}
            </a>
          </div>
        );
      })}
    </div>
  );
}

export default Breadcrumbs;