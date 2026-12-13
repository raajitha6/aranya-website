import { useEffect, useState } from 'react';

export function useFilmPreferences() {
  const [preferences, setPreferences] = useState({ visible: true, automatic: true });

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const sync = () => setPreferences({
      visible: !document.hidden,
      automatic: !motion.matches && !connection?.saveData,
    });

    sync();
    motion.addEventListener('change', sync);
    connection?.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      motion.removeEventListener('change', sync);
      connection?.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return preferences;
}
