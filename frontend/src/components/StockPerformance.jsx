import { useState, useRef, useEffect } from "react";
import { Download } from "lucide-react";
import StockChart from "./StockChart";
import StockStats from "./StockStats";
import { fetchStockData } from "../services/stockAPI";

const ranges = ["1W", "1M", "3M", "6M", "1Y", "5Y"];


function StockPerformance({ symbol = "TCS", refreshKey }) {

    const [range, setRange] = useState("1M");
    const [stock, setStock] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    const chartRef = useRef(null);

    useEffect(() => {

        let ignore = false;

        const loadStock = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await fetchStockData(symbol, range);

                if (!ignore) {
                    setStock(data);

                    setLastUpdated(
                        new Date().toLocaleTimeString("en-IN", {
                            timeZone: "Asia/Kolkata",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit"
                        })
                    );
                }

            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }

            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadStock();

        return () => {
            ignore = true;
        };

    }, [symbol, range, refreshKey]);

    const downloadChart = () => {
        if (!chartRef.current) return;

        const chart = chartRef.current.canvas;

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = chart.width;
        canvas.height = chart.height;

        ctx.fillStyle = "#18181b";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(chart, 0, 0);

        const link = document.createElement("a");

        link.href = canvas.toDataURL("image/png");
        link.download = `${symbol}_${range}.png`;

        link.click();
    };

    if (
        loading &&
        (!stock || stock.symbol !== symbol || stock.range !== range)
    ) {
        return (
            <div className="mt-6 h-96 bg-zinc-900 rounded-2xl
                      flex items-center justify-center">
                <p className="text-emerald-500 animate-pulse">
                    Loading stock data...
                </p>
            </div>
        );
    }

    if (error || !stock) {
        return (
            <div className="mt-6 bg-red-500/10 text-red-400
                      p-6 rounded-2xl">
                {error || "No stock data available"}
            </div>
        );
    }

    const { price, change, percentage, labels, prices } = stock;

    const isPositive = change >= 0;

    const changeColor =
        change > 0
            ? "text-emerald-500 bg-emerald-500/10"
            : change < 0
                ? "text-red-500 bg-red-500/10"
                : "text-zinc-400 bg-zinc-500/10";

    const sign = change > 0 ? "+" : change < 0 ? "-" : "";

    return (
        <>
            <div className="bg-zinc-900 border border-zinc-800
                    rounded-2xl p-6 mt-6">

                <div className="flex flex-wrap justify-between gap-4">

                    <div>
                        <p className="text-zinc-400 text-sm">
                            NSE • {stock.symbol}
                        </p>

                        <h2 className="text-2xl font-semibold mt-1">
                            {stock.symbol}
                        </h2>

                        <p className="text-xs text-zinc-500 mt-2">
                            Last refreshed: {lastUpdated} IST
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">

                        {ranges.map((period) => (
                            <button
                                key={period}
                                onClick={() => setRange(period)}
                                className={`px-4 py-2 rounded-lg text-sm
                cursor-pointer transition-colors ${range === period
                                        ? "bg-emerald-500/15 text-emerald-400"
                                        : "text-zinc-400 hover:bg-zinc-800"
                                    }`}
                            >
                                {period}
                            </button>
                        ))}

                        <button
                            onClick={downloadChart}
                            aria-label="Download chart"
                            title="Download chart"
                            className="ml-2 p-2 rounded-lg border
                       border-zinc-700 text-zinc-400
                       hover:text-white hover:bg-zinc-800
                       transition-colors cursor-pointer"
                        >
                            <Download size={18} />
                        </button>

                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-3 mb-6">

                    <h3 className="text-3xl font-semibold">
                        ₹{price.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </h3>

                    <span className={`text-sm font-medium px-3 py-1
                          rounded-lg ${changeColor}`}>
                        {sign}₹{Math.abs(change).toFixed(2)}
                        {" "}
                        ({sign}{Math.abs(percentage).toFixed(2)}%)
                    </span>

                </div>

                <StockChart
                    labels={labels}
                    prices={prices}
                    isPositive={isPositive}
                    chartRef={chartRef}
                    symbol={stock.symbol}
                />

            </div>

            <StockStats stock={stock} />

        </>
    );
}

export default StockPerformance;