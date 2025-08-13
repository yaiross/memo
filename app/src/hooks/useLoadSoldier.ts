import * as Validators from 'components/forms/utils/validators';
import * as UsersService from 'services/users-service';
import { Soldier } from "generics/interfaces/models/user";
import { useState } from "react";

interface UseLoadSoldier {
  error: boolean;
  loading: boolean;
  soldier: Soldier | null;
  loadSoldier: (mi: number) => Promise<void>;
}

function useLoadSoldier(): UseLoadSoldier {
  const [soldier, setSoldier] = useState<Soldier | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const loadSoldier = async (mi: number): Promise<void> => {
    setError(false);
    setSoldier(null);
    setLoading(false);

    if (Validators.digitsValidator(7)(mi) == true) {
      setLoading(true);
      try {
        const { data } = await UsersService.getSoldier(mi);
        setSoldier(data);
        setLoading(false);
      }
      catch (e: any) {
        setError(true);
        setLoading(false);
        setSoldier(null);
      };
    }
  };

  return {
    error,
    soldier,
    loading,
    loadSoldier
  };
}

export default useLoadSoldier;