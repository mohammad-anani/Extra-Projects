import { useEffect, useState } from "react";
import { useUser } from "./UserContext";

export default function useFetch(fetchingMethod, fetchingMethodParams = []) {
  const [data, setData] = useState([]);
  const { setLoading } = useUser();

  useEffect(() => {
    async function fetch() {
      setLoading?.(true);
      const result = await fetchingMethod(...fetchingMethodParams);
      setLoading?.(false);
      if (result) setData(result);
    }

    fetch();
  }, [fetchingMethod, ...fetchingMethodParams, setLoading]);

  return data;
}
