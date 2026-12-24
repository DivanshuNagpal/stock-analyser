import { useState } from "react";
import {
  LayoutDashboard,
  ChartCandlestick,
  Bookmark,
  Brain,
  Wallet,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChartNoAxesCombined,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Stock Analysis", icon: ChartCandlestick },
  { name: "Watchlist", icon: Bookmark },
  { name: "AI Forecast", icon: Brain },
  { name: "Portfolio", icon: Wallet },
  { name: "Settings", icon: Settings },
];

function Sidebar({ activePage, setActivePage }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`min-h-screen bg-zinc-900 border-r
        border-zinc-800 shrink-0 transition-all duration-300
        ${collapsed ? "w-20" : "w-72"}`}
    >
      {/* Logo and Collapse Button */}
      <div
        className={`flex items-center p-5 ${
          collapsed
            ? "flex-col gap-6"
            : "justify-between"
        }`}
      >
        <div className="flex items-center gap-3">
          <ChartNoAxesCombined
            size={28}
            className="text-emerald-500 shrink-0"
          />

          {!collapsed && (
            <div className="whitespace-nowrap">
              <h1 className="text-xl font-bold text-emerald-500">
                Stock Analyser
              </h1>

              <p className="text-xs text-zinc-400 mt-1">
                Financial Analytics
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="text-zinc-400 hover:text-white
                     hover:bg-zinc-800 p-2 rounded-lg
                     transition-colors cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <PanelLeftClose size={20} />
          )}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav
        className={`mt-6 space-y-2 ${
          collapsed ? "px-3" : "px-5"
        }`}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              aria-label={item.name}
              className={`group relative flex items-center
                w-full rounded-xl py-3 transition-colors
                duration-200 cursor-pointer
                ${collapsed ? "justify-center" : "gap-3 px-4"}
                ${
                  activePage === item.name
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`}
            >
              <Icon size={20} className="shrink-0" />

              {!collapsed && (
                <span className="whitespace-nowrap">
                  {item.name}
                </span>
              )}

              {/* Tooltip */}
              {collapsed && (
                <span
                  className="absolute left-full ml-4
                    bg-zinc-800 border border-zinc-700
                    text-white text-sm px-3 py-2
                    rounded-lg whitespace-nowrap
                    opacity-0 group-hover:opacity-100
                    group-focus-visible:opacity-100
                    pointer-events-none transition-opacity
                    duration-200 z-50 shadow-lg"
                >
                  {item.name}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;