import {
  LayoutDashboard,
  ChartCandlestick,
  Bookmark,
  Brain,
  Settings,
  Wallet2,
  Wallet,
  Wallet2Icon
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Stock Analysis", icon: ChartCandlestick },
  { name: "Watchlist", icon: Bookmark },
  { name: "AI Forecast", icon: Brain },
  { name: "Portfolio", icon: Wallet2Icon },
  { name: "Settings", icon: Settings }
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-72 min-h-screen bg-zinc-900 border-r border-zinc-800 p-6">

      <h1 className="text-2xl font-bold text-emerald-500">
        Stock Analyser
      </h1>

      <p className="text-sm text-zinc-400 mt-1">
        Financial Analytics
      </p>

      {/* 2. Navigation starts here */}
      <nav className="flex flex-col gap-2 mt-10">

        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`flex items-center gap-3 px-4 py-3
                        rounded-lg cursor-pointer transition-colors
    ${activePage === item.name
                ? "bg-emerald-500/10 text-emerald-400"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </button>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;
