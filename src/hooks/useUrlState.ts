import { useState, useEffect } from "react";

export const useURLState = (key: string, defaultValue = "") => {
  const [value, setValue] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || defaultValue;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (value) params.set(key, value);
    else params.delete(key);
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [key, value]);

  return [value, setValue] as const;
};
