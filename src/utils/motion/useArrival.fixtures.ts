import { useEffect, useState } from "react";

// For a story of something that loads: true for a moment, then false.
export const useArrival = (delayMs = 1500): boolean => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  return isLoading;
};
