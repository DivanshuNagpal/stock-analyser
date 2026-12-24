import { useState, useEffect } from "react";
import MarketCard from "./MarketCard";
import { fetchMarketData } from "../services/stockAPI";

function MarketOverview({ refreshKey }) {

  const [markets, setMarkets] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {

    const controller = new AbortController();

    const loadMarkets = async () => {
      setError("");
      try {
        const data = await fetchMarketData(controller.signal);

        setMarkets(data);

      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      }
    };

    loadMarkets();

    return () => controller.abort();

  }, [refreshKey]);

  if (error) {
    return (
      <p className="text-red-400 mt-6">
        {error}
      </p>
    );
  }

  if (!markets) {
    return (
      <p className="text-zinc-400 animate-pulse mt-6">
        Loading market data...
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2
                    lg:grid-cols-3 xl:grid-cols-5 gap-5 mt-6">

      {markets.map((market) => (

        <div key={market.name}>

          {market.value == null ? (

            <div className="bg-zinc-900 border border-zinc-800
                            rounded-2xl p-5">

              <p className="text-zinc-400 text-sm">
                {market.name}
              </p>

              <p className="text-zinc-500 mt-4">
                Data unavailable
              </p>

            </div>

          ) : (

            <>
              <MarketCard
                name={market.name}
                value={market.value}
                change={market.change}
              />

              <p className="text-xs text-zinc-500 mt-2">
                {market.date}
              </p>
            </>

          )}

        </div>

      ))}

    </div>
  );
}

export default MarketOverview;