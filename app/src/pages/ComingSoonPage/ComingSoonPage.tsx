import Button from "components/general/Button/Button";
import styles from './ComingSoonPage.module.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUmbrellaBeach } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function ComingSoonPage() {
  const navigate = useNavigate();;

  const handleBackClick = (): void => {
    navigate(-1);
  };

  return (
    <div className={styles.comingSoonPage}>
      <h1>הדף הזה עוד לא פעיל</h1>
      <FontAwesomeIcon icon={faUmbrellaBeach} />
      <Button onClick={handleBackClick}>חזרה</Button>
    </div>
  );
}

export default ComingSoonPage;