import { useState, useEffect } from "react";

function useMarketStatus() {

  const [marketStatus, setMarketStatus] = useState(null);

  useEffect(() => {

    let active = true;
    let timer;

    const checkStatus = async () => {

      try {
        const response = await fetch("/api/market/status");

        if (!response.ok) {
          throw new Error("Unable to fetch market status");
        }

        const data = await response.json();

        if (active) {
          setMarketStatus(data);
        }

      } catch (error) {

        console.error(error);

        if (active) {
          setMarketStatus(null);
        }

      } finally {

        if (active) {
          timer = setTimeout(checkStatus, 30000);
        }
      }
    };

    checkStatus();

    return () => {
      active = false;
      clearTimeout(timer);
    };

  }, []);

  return marketStatus;
}

export default useMarketStatus;