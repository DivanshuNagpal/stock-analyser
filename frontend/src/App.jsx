import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MarketOverview from "./components/MarketOverview";
import StockPerformance from "./components/StockPerformance";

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

  const handleSearch = (symbol) => {
    setSelectedStock(symbol);
    setActivePage("Stock Analysis");
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0 p-8">

        <Navbar onSearch={handleSearch} />

        <h1 className="text-3xl font-semibold mt-8">
          {activePage}
        </h1>

        <h2 className="text-xl font-medium text-zinc-300 mt-8">
          {pageHeadings[activePage]}
        </h2>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <MarketOverview />
            <StockPerformance />
          </>
        )}

        {/* Stock Analysis */}
        {activePage === "Stock Analysis" && selectedStock && (
          <div className="mt-6 bg-zinc-900 border border-zinc-800
                          rounded-xl p-6">

            <p className="text-zinc-400 text-sm">
              Selected Stock
            </p>

            <h3 className="text-3xl font-bold text-emerald-500 mt-2">
              {selectedStock}
            </h3>

          </div>
        )}

      </main>
    </div>
  );
}

export default App;