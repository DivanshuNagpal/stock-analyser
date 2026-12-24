import {
  TrendingUp,
  TrendingDown,
  Activity,
  ChartColumn
} from "lucide-react";

function StockStats({ stock }) {

  const stats = [
    {
      name: "Period High",
      value: stock.high,
      icon: TrendingUp,
      color: "text-emerald-500"
    },
    {
      name: "Period Low",
      value: stock.low,
      icon: TrendingDown,
      color: "text-red-500"
    },
    {
      name: "Average Price",
      value: stock.average,
      icon: Activity,
      color: "text-blue-400"
    },
    {
      name: "Total Volume",
      value: stock.volume,
      icon: ChartColumn,
      color: "text-purple-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2
                    xl:grid-cols-4 gap-5 mt-6">

      {stats.map((stat) => (
        <div
          key={stat.name}
          className="bg-zinc-900 border border-zinc-800
                     rounded-2xl p-5 hover:border-zinc-600
                     transition-colors"
        >

          <div className="flex items-center justify-between">

            <p className="text-sm text-zinc-400">
              {stat.name}
            </p>

            <stat.icon
              size={20}
              className={stat.color}
            />

          </div>

          <h3 className="text-2xl font-semibold mt-4">

            {stat.name === "Total Volume"
              ? stat.value.toLocaleString("en-IN")
              : `₹${stat.value.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}`
            }

          </h3>

        </div>
      ))}

    </div>
  );
}

export default StockStats;