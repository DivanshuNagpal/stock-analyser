import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const symbol = search.trim().toUpperCase();

    if (!symbol) return;

    onSearch(symbol);
    setSearch("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 bg-zinc-900
                 border border-zinc-800 rounded-xl
                 px-4 py-3 max-w-md
                 focus-within:border-emerald-500"
    >
      
      <input
        type="text"
        placeholder="Search stocks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-transparent outline-none text-white w-full"
      />

      <button type="submit" aria-label="Search" className="cursor-pointer">
        <Search size={20} className="text-zinc-400" />
      </button>

    </form>
  );
}

export default SearchBar;