import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MarketOverview from "./components/MarketOverview";
import StockPerformance from "./components/StockPerformance";
import useMarketStatus from "./hooks/useMarketStatus";

const pageHeadings = {
  Dashboard: "Indian Market Overview",
  Portfolio: "My Investments",
  Watchlist: "Saved Stocks",
  "Stock Analysis": "Stock Performance",
  "AI Forecast": "Price Predictions",
  Settings: "Preferences"
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedStock, setSelectedStock] = useState("");
  const marketStatus = useMarketStatus();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSearch = (symbol) => {
    setSelectedStock(symbol);
    setActivePage("Stock Analysis");
  };

  const handleRefresh = () => {
  setRefreshKey((prev) => prev + 1);
};

const isOpen = marketStatus?.isOpen;

useEffect(() => {

  if (!isOpen) return;

  const interval = setInterval(() => {

    setRefreshKey((prev) => prev + 1);

  }, 60000);

  return () => clearInterval(interval);

}, [isOpen]);

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0 p-8">

        <Navbar
  onSearch={handleSearch}
  marketStatus={marketStatus}
  onRefresh={handleRefresh}
/>

        <h1 className="text-3xl font-semibold mt-8">
          {activePage}
        </h1>

        <h2 className="text-xl font-medium text-zinc-300 mt-8">
          {pageHeadings[activePage]}
        </h2>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
  <>
    <MarketOverview refreshKey={refreshKey} />

    <StockPerformance refreshKey={refreshKey} />
  </>
)}

        {/* Stock Analysis */}
        {activePage === "Stock Analysis" && (
  selectedStock ? (
    <StockPerformance
      symbol={selectedStock}
      refreshKey={refreshKey}
    />
  ) : (
    <p className="text-zinc-500 mt-6">
      Search for a stock to begin.
    </p>
  )
)}

      </main>
    </div>
  );
}

export default App;