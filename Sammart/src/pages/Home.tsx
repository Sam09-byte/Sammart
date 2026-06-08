import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Zap, ChevronRight, Star, Clock, Shield, Truck, Bell, BellRing, Copy, Check, Timer, Tag, ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { useNotifyMe } from "@/context/NotifyMeContext";

const DEALS = [
  { label: "Flat 30% off on Vegetables", code: "VEGGIE30", gradient: "from-green-600 to-green-500", emoji: "🥦" },
  { label: "50% off on Snacks & Namkeen", code: "SNACK50", gradient: "from-purple-600 to-pink-500", emoji: "🍿" },
  { label: "Free delivery above ₹199", code: "AUTO", gradient: "from-orange-500 to-amber-400", emoji: "🛵" },
];

const FLASH_DEALS = [
  { id: 1,  pct: 29, label: "Fresh Tomatoes", weight: "500 g", price: 25, mrp: 35,  emoji: "🍅", image: "/images/products/tomatoes.png",  till: "03:42:17" },
  { id: 9,  pct: 25, label: "Shimla Apples",  weight: "1 kg",  price: 120, mrp: 160, emoji: "🍎", image: "/images/products/apples.png",    till: "01:15:03" },
  { id: 10, pct: 28, label: "Alphonso Mangoes", weight: "1 kg", price: 180, mrp: 250, emoji: "🥭", image: "/images/products/mangoes.png",   till: "05:59:48" },
  { id: 13, pct: 5,  label: "Full Cream Milk", weight: "1 L",  price: 62, mrp: 65,  emoji: "🥛", image: "",                               till: "02:30:00" },
];

const COUPONS = [
  { code: "SAMMART50", desc: "50% off on first order", color: "from-orange-500 to-red-500", min: "₹149 min" },
  { code: "SAVE30",    desc: "30% off on vegetables",  color: "from-green-500 to-teal-600", min: "₹99 min"  },
  { code: "UPIBACK10", desc: "10% UPI cashback",        color: "from-blue-500 to-indigo-600", min: "₹200 min" },
];

function FlashTimer({ till }: { till: string }) {
  const [time, setTime] = useState(till);
  useEffect(() => {
    const tick = () => {
      setTime(prev => {
        const [h, m, s] = prev.split(":").map(Number);
        const total = h * 3600 + m * 60 + s - 1;
        if (total <= 0) return "00:00:00";
        const nh = Math.floor(total / 3600);
        const nm = Math.floor((total % 3600) / 60);
        const ns = total % 60;
        return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}:${String(ns).padStart(2, "0")}`;
      });
    };
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-black tabular-nums text-orange-500 text-xs">{time}</span>
  );
}

function CouponCard({ code, desc, color, min }: { code: string; desc: string; color: string; min: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl p-4 flex items-center justify-between gap-3`}>
      <div>
        <p className="text-white/70 text-[10px] font-bold uppercase tracking-wide">{min} · {desc}</p>
        <p className="text-white font-black text-lg tracking-widest">{code}</p>
      </div>
      <button onClick={copy} className="flex-shrink-0 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 transition-colors border border-dashed border-white/50 rounded-lg px-3 py-2 text-white text-xs font-bold">
        {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
      </button>
    </div>
  );
}

function OosCallout() {
  const { openNotifyMe, isSubscribed } = useNotifyMe();
  const oosProducts = PRODUCTS.filter(p => !p.stock);
  if (!oosProducts.length) return null;
  return (
    <div className="max-w-7xl mx-auto px-4 mt-8">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-12 h-12 bg-orange-500/20 border border-orange-500/40 rounded-xl flex items-center justify-center flex-shrink-0">
          <Bell size={22} className="text-orange-400 fill-orange-400/40" />
        </div>
        <div className="flex-1">
          <p className="text-white font-black text-base mb-0.5">Coming Back Soon 🔜</p>
          <p className="text-gray-400 text-sm">These products are temporarily out of stock. Subscribe to get an instant SMS when they're available.</p>
        </div>
        <div className="flex flex-wrap gap-3 mt-1 sm:mt-0">
          {oosProducts.map(p => {
            const notified = isSubscribed(p.id);
            return (
              <button
                key={p.id}
                onClick={() => openNotifyMe(p.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold border transition-all ${
                  notified
                    ? "bg-orange-500/20 border-orange-400/60 text-orange-300"
                    : "bg-white/10 border-white/20 text-white hover:bg-orange-500/20 hover:border-orange-400/60 hover:text-orange-300"
                }`}
              >
                <span className="text-lg leading-none">{p.emoji}</span>
                <span>{p.name}</span>
                {notified
                  ? <BellRing size={13} className="text-orange-400 fill-orange-400/50 flex-shrink-0" />
                  : <Bell size={13} className="flex-shrink-0 opacity-60" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCat, setActiveCat] = useState("all");
  const [dealIdx, setDealIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const [, setLocation] = useLocation();

  useEffect(() => {
    const t = setInterval(() => setDealIdx(i => (i + 1) % DEALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const filtered = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  const deal = DEALS[dealIdx];

  return (
    <main>
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-gray-950 via-green-950 to-green-900 text-white overflow-hidden relative">
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/svg%3E\")" }}
        />
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 flex flex-col md:flex-row items-center gap-10 relative">
          {/* Left */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-orange-300 rounded-full px-4 py-1.5 text-xs font-bold mb-5">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live · Delivering in your city right now
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4">
              Groceries in<br />
              <span className="text-yellow-400">10 Minutes!</span>
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-md">
              5000+ daily essentials — fresh vegetables, dairy, snacks &amp; more — delivered from our dark store to your door at rocket speed.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                data-testid="btn-shop-now"
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-orange-500/30"
              >
                <Zap size={16} className="fill-white" /> Shop Now
              </button>
              <button
                onClick={() => setLocation("/deals")}
                className="bg-white/10 border border-white/25 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors"
              >
                🔥 View Deals <ChevronRight size={16} />
              </button>
            </div>
            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[["10 Min", "Avg delivery"], ["5000+", "Products"], ["50L+", "Happy customers"], ["40+", "Cities"]].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-black text-yellow-400">{n}</div>
                  <div className="text-xs text-white/50 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating cards */}
          <div className="flex-shrink-0 flex flex-col gap-3 w-64">
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-5 text-center">
              <div className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Your order arrives in</div>
              <div className="text-5xl font-black text-yellow-400 tabular-nums">09:47</div>
              <div className="text-xs text-white/50 mt-1">minutes · real-time tracking</div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 bg-orange-500/30 rounded-lg flex items-center justify-center text-xl">✅</div>
              <div>
                <div className="text-[11px] text-white/50">Just delivered to Priya S.</div>
                <div className="text-sm font-bold text-white">Amul Milk + Bread</div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 bg-green-500/30 rounded-lg flex items-center justify-center text-xl">🛵</div>
              <div>
                <div className="text-[11px] text-white/50">Out for delivery</div>
                <div className="text-sm font-bold text-white">Rahul's order · 3 min away</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEAL BANNER ── */}
      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className={`bg-gradient-to-r ${deal.gradient} rounded-2xl p-5 md:p-7 flex items-center justify-between gap-4 transition-all duration-500`}>
          <div>
            <div className="text-white/70 text-xs font-bold uppercase tracking-wide mb-1">Limited Time Offer</div>
            <h2 className="text-white text-xl md:text-2xl font-black">{deal.emoji} {deal.label}</h2>
            {deal.code !== "AUTO" && (
              <div className="mt-3 inline-flex items-center gap-2 bg-white/20 border border-dashed border-white/50 rounded-lg px-3 py-1.5 text-white font-bold text-sm">
                Use code: <strong>{deal.code}</strong>
              </div>
            )}
          </div>
          <div className="flex gap-1.5">
            {DEALS.map((_, i) => (
              <button key={i} onClick={() => setDealIdx(i)} className={`w-2 h-2 rounded-full transition-all ${i === dealIdx ? "bg-white w-4" : "bg-white/40"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* ── OFFERS ROW ── */}
      <div className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { bg: "from-indigo-500 to-purple-600", icon: "🛵", title: "First Order Free Delivery", sub: "No minimum required", tag: "AUTO" },
          { bg: "from-pink-500 to-rose-600",     icon: "🎉", title: "50% Off on Snacks",          sub: "Haldirams, Parle & more",  tag: "SNACK50" },
          { bg: "from-sky-500 to-blue-600",      icon: "💸", title: "10% UPI Cashback",          sub: "PhonePe, GPay, Paytm",     tag: "UPIBACK" },
        ].map(o => (
          <div key={o.title} className={`bg-gradient-to-br ${o.bg} rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:-translate-y-1 transition-transform`}>
            <span className="text-3xl">{o.icon}</span>
            <div>
              <div className="text-white font-bold text-sm">{o.title}</div>
              <div className="text-white/70 text-xs">{o.sub}</div>
              <span className="mt-1 inline-block bg-white/25 text-white text-[10px] font-bold px-2 py-0.5 rounded">{o.tag}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── FLASH DEALS SECTION ── */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-500 rounded-xl flex items-center justify-center">
              <Zap size={16} className="text-white fill-white" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900">⚡ Flash Deals</h2>
              <p className="text-xs text-gray-400">Limited time — grab before they're gone!</p>
            </div>
          </div>
          <button
            onClick={() => setLocation("/deals")}
            className="flex items-center gap-1.5 text-orange-500 text-sm font-bold hover:underline"
          >
            See all <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FLASH_DEALS.map(fd => {
            const imgOk = !!fd.image && !imgErrors[fd.id];
            return (
              <div key={fd.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="relative">
                  <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-lg">{fd.pct}% OFF</span>
                  {imgOk ? (
                    <img src={fd.image} alt={fd.label} onError={() => setImgErrors(e => ({ ...e, [fd.id]: true }))}
                      className="w-full h-28 object-cover bg-gray-50" />
                  ) : (
                    <div className="w-full h-28 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-5xl">{fd.emoji}</div>
                  )}
                </div>
                <div className="p-3">
                  <p className="font-bold text-gray-900 text-sm leading-tight">{fd.label}</p>
                  <p className="text-xs text-gray-400">{fd.weight}</p>
                  <div className="flex items-baseline gap-1.5 mt-1.5">
                    <span className="font-black text-gray-900">₹{fd.price}</span>
                    <span className="text-xs text-gray-400 line-through">₹{fd.mrp}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Timer size={11} className="text-orange-500 flex-shrink-0" />
                    <FlashTimer till={fd.till} />
                    <span className="text-[10px] text-gray-400">left</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── NOTIFY ME — OUT OF STOCK CALLOUT ── */}
      <OosCallout />

      {/* ── COUPON STRIP ── */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center">
              <Tag size={16} className="text-orange-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900">🎟️ Save More with Coupons</h2>
              <p className="text-xs text-gray-400">Tap to copy and apply at checkout</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {COUPONS.map(c => <CouponCard key={c.code} {...c} />)}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-gray-900">Shop by Category</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              data-testid={`btn-cat-${cat.id}`}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 snap-start flex flex-col items-center gap-2 transition-all ${activeCat === cat.id ? "scale-105" : "hover:scale-102"}`}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all border-2 ${activeCat === cat.id ? "border-orange-500 shadow-lg shadow-orange-200" : "border-transparent"}`}
                style={{ background: cat.bg }}
              >
                {cat.emoji}
              </div>
              <span className={`text-[11px] font-bold whitespace-nowrap ${activeCat === cat.id ? "text-orange-500" : "text-gray-500"}`}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <div id="products" className="max-w-7xl mx-auto px-4 mt-8 mb-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-black text-gray-900">
              {activeCat === "all" ? "🔥 Popular Right Now" : `${CATEGORIES.find(c => c.id === activeCat)?.emoji} ${CATEGORIES.find(c => c.id === activeCat)?.label}`}
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">{filtered.length} products · Delivered in 10 min</p>
          </div>
          <button onClick={() => setLocation("/search")} className="text-orange-500 text-sm font-bold flex items-center gap-1 cursor-pointer hover:underline">
            View All <ChevronRight size={14} />
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">🔍</div>
            <p className="font-semibold">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>

      {/* ── WHY SAMMART ── */}
      <section className="bg-gray-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-2">Why Sammart?</h2>
          <p className="text-gray-500 mb-10">Built for India. Built for speed. Built for you.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { Icon: Zap,    color: "text-yellow-400", title: "10 Min Delivery",    sub: "Fastest in India" },
              { Icon: Star,   color: "text-orange-400", title: "Best Prices",        sub: "Price matched daily" },
              { Icon: Shield, color: "text-green-400",  title: "100% Fresh",        sub: "Quality guaranteed" },
              { Icon: Truck,  color: "text-blue-400",   title: "5000+ Products",    sub: "Everything you need" },
              { Icon: Clock,  color: "text-pink-400",   title: "Easy Returns",      sub: "No questions asked" },
              { Icon: Star,   color: "text-purple-400", title: "Multiple Payments", sub: "UPI, Card, COD" },
            ].map(({ Icon, color, title, sub }) => (
              <div key={title} className="bg-white/5 hover:bg-orange-500/10 border border-white/8 hover:border-orange-500/30 rounded-2xl p-5 text-center transition-all hover:-translate-y-1 cursor-default">
                <Icon size={28} className={`${color} mx-auto mb-3`} />
                <div className="text-white font-bold text-sm mb-1">{title}</div>
                <div className="text-gray-500 text-xs">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <div className="bg-white py-10 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Trusted Brands We Carry</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Amul", "Parle", "Haldirams", "Mother Dairy", "MDH", "Everest", "Britannia", "Tata", "ITC", "Dabur", "Marico", "Nestle"].map(b => (
              <div key={b} className="px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-500 text-sm hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 transition-all cursor-pointer">
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── APP DOWNLOAD ── */}
      <section className="bg-gradient-to-br from-orange-500 via-orange-500 to-yellow-400 py-14 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-black text-white mb-3">Download the Sammart App</h2>
            <p className="text-white/80 text-base mb-6 max-w-md">
              Exclusive app-only deals, real-time tracking, and reorder with one tap.
            </p>
            <div className="flex flex-wrap gap-3">
              {[{ icon: "🍎", store: "App Store", sub: "Download on the" }, { icon: "▶", store: "Google Play", sub: "Get it on" }].map(a => (
                <button key={a.store} className="bg-black text-white rounded-xl px-5 py-3 flex items-center gap-3 hover:-translate-y-1 transition-transform">
                  <span className="text-2xl">{a.icon}</span>
                  <div className="text-left">
                    <div className="text-[10px] opacity-60">{a.sub}</div>
                    <div className="font-bold text-sm">{a.store}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="text-[120px] drop-shadow-2xl select-none">📱</div>
        </div>
      </section>
    </main>
  );
}
