export async function fetchStockData(symbol, range) {
  const response = await fetch(
    `/api/stock/${encodeURIComponent(symbol)}?range=${range}`
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch stock data");
  }

  return result.data;
}
export async function fetchMarketData(signal) {

  const response = await fetch("/api/market", {
    signal
  });

  if (!response.ok) {
    throw new Error("Unable to fetch market data");
  }

  const result = await response.json();

  return result;
}