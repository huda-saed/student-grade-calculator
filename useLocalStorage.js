import { useState, useEffect } from "react";

// Works like useState, but the value is also saved in the browser's LocalStorage,
// so it is still there after you refresh or close the page.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue; // storage blocked or data damaged
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore errors (for example, private mode with storage turned off)
    }
  }, [key, value]);

  return [value, setValue];
}
