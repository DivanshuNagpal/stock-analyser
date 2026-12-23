import { useState, useRef } from "react";
import { Download } from "lucide-react";
import StockChart from "./StockChart";

const stockData = {
    "1W": {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        prices: [1420, 1450, 1435, 1480, 1510]
    },

    "1M": {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        prices: [1580, 1540, 1480, 1510]
    },

    "3M": {
        labels: ["Oct", "Nov", "Dec"],
        prices: [1450, 1580, 1510]
    },

    "6M": {
        labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        prices: [1250, 1340, 1290, 1450, 1580, 1510]
    },

    "1Y": {
        labels: [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ],
        prices: [
            1100, 1150, 1200, 1140, 1180, 1240,
            1250, 1340, 1290, 1450, 1580, 1510
        ]
    },

    "5Y": {
        labels: ["2022", "2023", "2024", "2025", "2026"],
        prices: [850, 1050, 1380, 1250, 1510]
    }
};

function StockPerformance() {
    const [range, setRange] = useState("1M");
    const chartRef = useRef(null);

    const { labels, prices } = stockData[range];

    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];

    const change = lastPrice - firstPrice;
    const percentage = (change / firstPrice) * 100;

    const isPositive = change >= 0;

    const changeColor =
        change > 0
            ? "text-emerald-500 bg-emerald-500/10"
            : change < 0
                ? "text-red-500 bg-red-500/10"
                : "text-zinc-400 bg-zinc-500/10";

    const sign = change > 0 ? "+" : change < 0 ? "-" : "";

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
        link.download = `RELIANCE_${range}.png`;

        link.click();
    };

    return (
        <div className="bg-zinc-900 border border-zinc-800
                    rounded-2xl p-6 mt-6">

            {/* Company Details */}
            <div className="flex flex-wrap justify-between gap-4">

                <div>
                    <p className="text-zinc-400 text-sm">
                        NSE • RELIANCE
                    </p>

                    <h2 className="text-2xl font-semibold mt-1">
                        Reliance Industries
                    </h2>
                </div>

                {/* Time Range Buttons */}
                <div className="flex flex-wrap items-center gap-2">

                    {Object.keys(stockData).map((period) => (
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

            {/* Stock Price */}
            <div className="flex flex-wrap items-center gap-4 mt-3 mb-6">

                <h3 className="text-3xl font-semibold">
                    ₹{lastPrice.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </h3>

                {/* Price Change */}
                <span className={`text-sm font-medium px-3 py-1
                          rounded-lg ${changeColor}`}>

                    {sign}₹{Math.abs(change).toFixed(2)}
                    {" "}
                    ({sign}{Math.abs(percentage).toFixed(2)}%)

                </span>

            </div>

            {/* Stock Chart */}
            <StockChart
                labels={labels}
                prices={prices}
                isPositive={isPositive}
                chartRef={chartRef}
            />

        </div>
    );
}

export default StockPerformance;