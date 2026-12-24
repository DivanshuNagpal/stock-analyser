import { Bell, Moon, RefreshCw } from "lucide-react";
import SearchBar from "./SearchBar";

function Navbar({ onSearch, marketStatus, onRefresh }) {
  return (
    <header className="flex items-center justify-between
                       gap-6 pb-6 border-b border-zinc-800">

      <div className="flex-1 max-w-md">
        <SearchBar onSearch={onSearch} />
      </div>

      <div className="flex items-center gap-6">

        {/* Market Status */}

<div
  title={marketStatus?.reason}
  className={`flex items-center gap-2 px-3 py-2
              rounded-full text-xs font-medium
              whitespace-nowrap ${
    marketStatus?.status === "Open"
      ? "bg-emerald-500/10 text-emerald-400"
      : marketStatus?.status === "Closed"
      ? "bg-red-500/10 text-red-400"
      : "bg-zinc-800 text-zinc-400"
  }`}
>

  <span
    className={`w-2 h-2 rounded-full ${
      marketStatus?.status === "Open"
        ? "bg-emerald-500 animate-pulse"
        : marketStatus?.status === "Closed"
        ? "bg-red-500"
        : "bg-zinc-500"
    }`}
  />

  {marketStatus
    ? `Market ${marketStatus.status}`
    : "Status unavailable"}

</div>

{/* Manual Refresh */}

<button
  onClick={onRefresh}
  title="Refresh market data"
  aria-label="Refresh market data"
  className="text-zinc-400 hover:text-emerald-400
             transition-colors cursor-pointer"
>
  <RefreshCw size={20} />
</button>

        {/* Theme Button */}
        <button
          aria-label="Toggle theme"
          className="text-zinc-400 hover:text-white
                     cursor-pointer transition-colors"
        >
          <Moon size={22} />
        </button>

        {/* Notification Button */}
        <button
          aria-label="Notifications"
          className="relative text-zinc-400 hover:text-white
                     cursor-pointer transition-colors"
        >
          <Bell size={22} />

          <span className="absolute -top-1 -right-1
                           w-2.5 h-2.5 bg-red-500
                           rounded-full border-2 border-zinc-950">
          </span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full
                          bg-emerald-500 text-black
                          flex items-center justify-center
                          font-semibold">
            DN
          </div>

          <div className="hidden md:block">
            <p className="text-sm font-medium">
              Divanshu Nagpal
            </p>

            <p className="text-xs text-zinc-500">
              Personal Account
            </p>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;