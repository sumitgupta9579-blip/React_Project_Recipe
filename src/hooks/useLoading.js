import { useCallback, useState } from "react";

function useLoading() {
  const [loading, setLoading] = useState(true);

  const startLoading = useCallback(() => setLoading(true), []);

  const stopLoading = useCallback(() => setLoading(false), []);

  return {
    loading,
    startLoading,
    stopLoading,
  };
}

export default useLoading;