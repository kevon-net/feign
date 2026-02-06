import { LOCAL_STORAGE_NAME } from '@repo/constants/names';
import {
  getFromLocalStorage,
  saveToLocalStorage,
} from '@repo/utilities/storage';
import { useEffect, useState } from 'react';

export const useAuthCode = () => {
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const codeProvided = getFromLocalStorage(LOCAL_STORAGE_NAME.CODE_PROVIDED);

    if (codeProvided == true) {
      setAuthorized(true);
    } else {
      setAuthorized(false);
    }
  }, []);

  const handleAuthorize = (params: { code: string }) => {
    const authCode = '6835';

    if (params.code == authCode) {
      saveToLocalStorage(LOCAL_STORAGE_NAME.CODE_PROVIDED, true);
      setAuthorized(true);
      window.location.reload();
    }
  };

  return { authorized, handleAuthorize };
};
