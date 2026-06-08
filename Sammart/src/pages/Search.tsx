import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/data/products";

export default function Search() {
  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get("q") || "";
  const [q, setQ] = useState(initialQ);
  const [activeCat, setActiveCat] = useState("all");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQ(p.get("q") || "");
  }, []);

  const results = PRODUCTS.filter(p => {
    const matchesCat = activeCat === "all" || p.cat === activeCat;
    const matchesQ   = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase());
    return matchesCat && matchesQ;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Search bar */}
      <div className="flex items-center gap-3 bg-gray-100 border-2 border-transparent focus-within:border-orange-400 focus-within:bg-white rounded-2xl px-4 py-3 mb-6 transition-all">
        <SearchIcon size={20} className="text-gray-400" />
        <input
          data-testid="input-search-page"
          autoFocus
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search groceries, snacks, dairy..."
          className="flex-1 bg-transparent outline-none text-base text-gray-800 placeholder:text-gray-400"
        />
      </div>

      {/* Category filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            data-testid={`filter-${cat.id}`}
            onClick={() => setActiveCat(cat.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${activeCat === cat.id ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-gray-200 text-gray-600 hover:border-orange-300"}`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          {q ? <>Results for <strong className="text-gray-900">"{q}"</strong> · </> : ""}{results.length} products
        </p>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-lg font-bold text-gray-600">No products found</p>
          <p className="text-sm mt-1">Try a different search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
