import { useState, useCallback } from 'react';

let _toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useToast = (): [string | null, (msg: string) => void] => {
  const [toast, setToast] = useState<string | null>(null);
  const show = useCallback((msg: string) => {
    setToast(msg);
    if (_toastTimer) {
      clearTimeout(_toastTimer);
    }
    _toastTimer = setTimeout(() => setToast(null), 2600);
  }, []);
  return [toast, show];
};
