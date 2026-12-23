import { TrendingUp, TrendingDown, Minus } from "lucide-react";

function MarketCard({ name, value, change }) {
    const color =
        change > 0
            ? "text-emerald-500"
            : change < 0
                ? "text-red-500"
                : "text-zinc-400";

    const Icon =
        change > 0
            ? TrendingUp
            : change < 0
                ? TrendingDown
                : Minus;

    return (
        <div className="bg-zinc-900 border border-zinc-800
                    rounded-2xl p-5 hover:border-zinc-600
                    transition-colors">

            <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-400">
                    {name}
                </p>

                <Icon size={20} className={color} />
            </div>

            <h3 className="text-2xl font-semibold mt-4">
                {value.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}
            </h3>

            <p className={`text-sm font-medium mt-2 ${color}`}>
                {change > 0 ? "+" : ""}{change.toFixed(2)}%
            </p>

        </div>
    );
}

export default MarketCard;