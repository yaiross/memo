import UserProvider from "providers/UserProvider/UserProvider";
import styles from './App.module.scss';
import NumberField from "components/fields/NumberField/NumberField";
import { useEffect, useState } from "react";
import Button from "components/general/Button/Button";

function App() {
  const [userMi, setUserMi] = useState<number | null>(null);
  const [showMiForm, setShowMiForm] = useState<boolean>(false);
  const [localStorageMi, setLocalStorageMi] = useState<string | null>(null);

  useEffect(() => {
    if (!localStorage.getItem('mi')) {
      setShowMiForm(true);
    } else {
      setLocalStorageMi(localStorage.getItem('mi'));
    }
  }, []);

  return (
    <div className={styles.app}>
      {localStorageMi && <UserProvider />}
      {showMiForm && (
        <>
          <NumberField className={styles.miField} value={userMi} placeholder='מ"א' onChange={(e: any) => {
            setUserMi(e as any);
          }} />
          <Button className={styles.miButton} onClick={(_: any) => {
            localStorage.setItem('mi', JSON.stringify({ mi: userMi }));
            setShowMiForm(false);
            setLocalStorageMi(localStorage.getItem('mi'));
          }}>
            היכנס
          </Button>
        </>
      )}
    </div>
  );
}

export default App;