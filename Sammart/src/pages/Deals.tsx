import { useState, useEffect } from "react";
import { Zap, Flame, Tag, ShoppingCart, Clock, Package, Percent, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import type { Product } from "@/context/CartContext";

// ── Countdown to midnight ──────────────────────────────────────────────────
function useCountdown() {
  const [secs, setSecs] = useState(() => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return Math.floor((midnight.getTime() - now.getTime()) / 1000);
  });

  useEffect(() => {
    const id = setInterval(() => setSecs(s => (s <= 1 ? 0 : s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(secs / 3600)).padStart(2, "0");
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return { h, m, s };
}

// ── Flash-sale config ─────────────────────────────────────────────────────
const FLASH_SALE: { id: number; salePrice: number }[] = [
  { id: 13, salePrice: 52  },
  { id: 9,  salePrice: 89  },
  { id: 34, salePrice: 189 },
  { id: 26, salePrice: 79  },
  { id: 20, salePrice: 45  },
  { id: 35, salePrice: 269 },
];

// ── Bundle deals ───────────────────────────────────────────────────────────
const BUNDLES = [
  {
    id: "b1",
    title: "Morning Essentials",
    subtitle: "Start your day right",
    color: "from-amber-400 to-orange-500",
    items: [1, 3, 13, 15],
    originalTotal: 182,
    bundlePrice: 139,
    emoji: "🌅",
  },
  {
    id: "b2",
    title: "Healthy Snack Box",
    subtitle: "Guilt-free munching",
    color: "from-green-400 to-emerald-600",
    items: [2, 5, 7, 8],
    originalTotal: 113,
    bundlePrice: 85,
    emoji: "🥗",
  },
  {
    id: "b3",
    title: "Weekend Party Pack",
    subtitle: "Great for gatherings",
    color: "from-purple-500 to-pink-500",
    items: [20, 21, 18, 19],
    originalTotal: 215,
    bundlePrice: 169,
    emoji: "🎉",
  },
  {
    id: "b4",
    title: "Dal Chawal Special",
    subtitle: "Home cook favourite",
    color: "from-yellow-400 to-amber-500",
    items: [35, 34, 3, 4],
    originalTotal: 448,
    bundlePrice: 369,
    emoji: "🍛",
  },
];

// ── Category-wide discounts ────────────────────────────────────────────────
const CAT_DEALS = [
  { cat: "veg",   label: "Vegetables", off: 30, color: "bg-green-100 text-green-800",   emoji: "🥦", border: "border-green-200"  },
  { cat: "fruit", label: "Fruits",     off: 20, color: "bg-orange-100 text-orange-800", emoji: "🍎", border: "border-orange-200" },
  { cat: "dairy", label: "Dairy",      off: 15, color: "bg-yellow-100 text-yellow-800", emoji: "🥛", border: "border-yellow-200" },
  { cat: "snack", label: "Snacks",     off: 25, color: "bg-purple-100 text-purple-800", emoji: "🍿", border: "border-purple-200" },
];

// ── Coupon codes ───────────────────────────────────────────────────────────
const COUPONS = [
  { code: "VEGGIE30",  off: "30% OFF",  on: "Vegetables",   min: "₹0",   color: "from-green-500 to-emerald-600" },
  { code: "SAMMART50", off: "50% OFF",  on: "First Order",  min: "₹0",   color: "from-orange-500 to-red-500"    },
  { code: "DAIRY15",   off: "₹15 OFF",  on: "Dairy items",  min: "₹99",  color: "from-yellow-500 to-amber-500"  },
  { code: "SAVE100",   off: "₹100 OFF", on: "Order >₹499",  min: "₹499", color: "from-purple-500 to-pink-500"   },
];

const MOST_LOVED_IDS = [9, 13, 35, 15, 32, 26];

// ── Digit block ────────────────────────────────────────────────────────────
function Digit({ val, label }: { val: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-0.5">
        {val.split("").map((d, i) => (
          <span key={i} className="bg-gray-900 text-white font-black text-2xl w-9 h-11 flex items-center justify-center rounded-lg tabular-nums">
            {d}
          </span>
        ))}
      </div>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}

// ── Flash sale card ────────────────────────────────────────────────────────
function FlashCard({ product, salePrice }: { product: Product; salePrice: number }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const [imgError, setImgError] = useState(false);
  const qty = cart[product.id] || 0;
  const disc = Math.round((1 - salePrice / product.mrp) * 100);
  const saleProduct = { ...product, price: salePrice };

  return (
    <div className="bg-white rounded-2xl border border-orange-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col">
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 bg-gradient-to-r from-red-500 to-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
          ⚡ {disc}% OFF
        </span>
        {product.image && !imgError ? (
          <img src={product.image} alt={product.name} onError={() => setImgError(true)}
            className="w-full h-32 object-cover bg-gray-50" loading="lazy" />
        ) : (
          <div className="w-full h-32 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-5xl select-none">
            {product.emoji}
          </div>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{product.brand}</p>
        <p className="text-sm font-bold text-gray-800 mt-0.5 leading-tight">{product.name}</p>
        <p className="text-xs text-gray-400">{product.weight}</p>
        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-base font-black text-red-600">₹{salePrice}</span>
          <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>
        </div>
        <p className="text-[11px] font-bold text-green-700">Save ₹{product.mrp - salePrice}</p>
        <div className="mt-2">
          {qty === 0 ? (
            <button
              onClick={() => addToCart(saleProduct)}
              className="w-full flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white rounded-lg py-1.5 text-sm font-bold transition-colors"
            >
              <ShoppingCart size={13} /> Add
            </button>
          ) : (
            <div className="flex items-center justify-between bg-orange-500 rounded-lg overflow-hidden">
              <button onClick={() => removeFromCart(product.id)} className="text-white px-3 py-1.5 hover:bg-orange-600 text-sm font-black">−</button>
              <span className="text-white font-black text-sm">{qty}</span>
              <button onClick={() => addToCart(saleProduct)} className="text-white px-3 py-1.5 hover:bg-orange-600 text-sm font-black">+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Bundle card ────────────────────────────────────────────────────────────
function BundleCard({ bundle }: { bundle: typeof BUNDLES[0] }) {
  const { addToCart } = useCart();
  const products = bundle.items.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) as Product[];
  const disc = Math.round((1 - bundle.bundlePrice / bundle.originalTotal) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      <div className={`bg-gradient-to-r ${bundle.color} p-4 flex items-center justify-between`}>
        <div>
          <p className="text-white/80 text-xs font-semibold uppercase tracking-wide">Bundle Deal</p>
          <p className="text-white font-black text-lg leading-tight">{bundle.title}</p>
          <p className="text-white/80 text-xs mt-0.5">{bundle.subtitle}</p>
        </div>
        <span className="text-4xl">{bundle.emoji}</span>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {products.map(p => (
            <span key={p.id} className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-lg flex items-center gap-1">
              {p.emoji} {p.name}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-gray-900">₹{bundle.bundlePrice}</span>
              <span className="text-sm text-gray-400 line-through">₹{bundle.originalTotal}</span>
            </div>
            <p className="text-xs font-bold text-green-700">Save ₹{bundle.originalTotal - bundle.bundlePrice} ({disc}% off)</p>
          </div>
          <button
            onClick={() => products.forEach(p => addToCart(p))}
            className="flex items-center gap-1.5 bg-gray-900 hover:bg-gray-700 text-white rounded-xl px-4 py-2 text-sm font-bold transition-colors"
          >
            <Package size={14} /> Add Bundle
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Most-loved card (own component so hooks are at top level) ─────────────
function MostLovedCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
      {product.image && !imgErr ? (
        <img src={product.image} alt={product.name} onError={() => setImgErr(true)}
          className="w-full h-28 object-cover bg-gray-50" loading="lazy" />
      ) : (
        <div className="w-full h-28 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-4xl">{product.emoji}</div>
      )}
      <div className="p-2.5">
        <p className="text-xs font-bold text-gray-800 leading-tight">{product.name}</p>
        <p className="text-xs text-gray-400">{product.weight}</p>
        <div className="flex items-center justify-between mt-1.5">
          <span className="font-black text-sm text-gray-900">₹{product.price}</span>
          <button
            onClick={() => addToCart(product)}
            className="bg-green-700 hover:bg-green-800 text-white rounded-lg px-2 py-1 text-xs font-bold transition-colors"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Section header helper ──────────────────────────────────────────────────
function SectionHeader({ iconBg, icon: Icon, title, sub }: {
  iconBg: string; icon: React.ComponentType<{ size: number; className?: string }>; title: string; sub: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className={`w-8 h-8 ${iconBg} rounded-xl flex items-center justify-center`}>
        <Icon size={16} className="text-white" />
      </div>
      <div>
        <h2 className="text-xl font-black text-gray-900">{title}</h2>
        <p className="text-xs text-gray-500">{sub}</p>
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function Deals() {
  const { h, m, s } = useCountdown();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  function copyCode(code: string) {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  }

  const mostLoved = MOST_LOVED_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) as Product[];
  const flashProducts = FLASH_SALE.map(f => ({ ...f, product: PRODUCTS.find(p => p.id === f.id) })).filter(f => f.product) as { id: number; salePrice: number; product: Product }[];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* ── Hero ── */}
      <div className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 rounded-3xl p-6 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-end pr-8 pointer-events-none select-none opacity-10 text-[180px] leading-none">
          🔥
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Flame size={18} className="text-yellow-300 fill-yellow-300" />
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">Today Only</span>
            </div>
            <h1 className="text-white font-black text-4xl leading-none mb-2">Deals &amp; Offers</h1>
            <p className="text-white/80 text-sm">Biggest savings on fresh groceries, snacks &amp; more</p>
          </div>
          {/* Countdown */}
          <div className="bg-white/20 backdrop-blur rounded-2xl px-5 py-4">
            <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
              <Clock size={10} /> Ends in
            </p>
            <div className="flex items-end gap-1.5">
              <Digit val={h} label="hrs" />
              <span className="text-white font-black text-2xl mb-5">:</span>
              <Digit val={m} label="min" />
              <span className="text-white font-black text-2xl mb-5">:</span>
              <Digit val={s} label="sec" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Flash Sale ── */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <SectionHeader
            iconBg="bg-gradient-to-br from-red-500 to-orange-500"
            icon={Zap}
            title="Flash Sale"
            sub="Deepest discounts — today only"
          />
          <span className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 text-xs font-black px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse inline-block" />
            LIVE
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {flashProducts.map(f => (
            <FlashCard key={f.id} product={f.product} salePrice={f.salePrice} />
          ))}
        </div>
      </section>

      {/* ── Category discounts ── */}
      <section className="mb-10">
        <SectionHeader
          iconBg="bg-gradient-to-br from-green-500 to-emerald-600"
          icon={Percent}
          title="Category Discounts"
          sub="Flat off across entire categories"
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CAT_DEALS.map(c => (
            <a
              key={c.cat}
              href={`/search?cat=${c.cat}`}
              className={`flex flex-col items-center justify-center gap-2 py-7 rounded-2xl border-2 ${c.border} ${c.color} hover:scale-[1.02] transition-transform cursor-pointer no-underline`}
            >
              <span className="text-5xl">{c.emoji}</span>
              <div className="text-center">
                <p className="font-black text-3xl leading-none">{c.off}%</p>
                <p className="font-semibold text-sm">OFF {c.label}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Bundle deals ── */}
      <section className="mb-10">
        <SectionHeader
          iconBg="bg-gradient-to-br from-purple-500 to-pink-500"
          icon={Package}
          title="Bundle Deals"
          sub="Buy together &amp; save more"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BUNDLES.map(b => <BundleCard key={b.id} bundle={b} />)}
        </div>
      </section>

      {/* ── Coupon codes ── */}
      <section className="mb-10">
        <SectionHeader
          iconBg="bg-gradient-to-br from-yellow-400 to-orange-500"
          icon={Tag}
          title="Coupon Codes"
          sub="Tap to copy & apply at checkout"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {COUPONS.map(c => (
            <div key={c.code} className="bg-white rounded-2xl border border-dashed border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className={`bg-gradient-to-r ${c.color} px-4 py-3`}>
                <p className="text-white font-black text-xl">{c.off}</p>
                <p className="text-white/80 text-xs font-semibold">{c.on}</p>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-black text-gray-900 text-sm tracking-wider font-mono">{c.code}</p>
                  {c.min !== "₹0" && <p className="text-[11px] text-gray-400">Min. order {c.min}</p>}
                </div>
                <button
                  onClick={() => copyCode(c.code)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex-shrink-0 ${
                    copiedCode === c.code
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`}
                >
                  {copiedCode === c.code ? "✓ Copied!" : "Copy"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Most Loved ── */}
      <section className="mb-6">
        <SectionHeader
          iconBg="bg-gradient-to-br from-amber-400 to-yellow-500"
          icon={Star}
          title="Most Loved"
          sub="Customer favourites this week"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {mostLoved.map(p => <MostLovedCard key={p.id} product={p} />)}
        </div>
      </section>

    </div>
  );
}
