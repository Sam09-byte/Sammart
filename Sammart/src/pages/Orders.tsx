import { useState } from "react";
import { useLocation } from "wouter";
import {
  CheckCircle, Package, Truck, Home, Clock, Search,
  Star, RotateCcw, FileText, Filter, ChevronDown, X, Zap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";

const ALL_ORDERS = [
  {
    id: "SM2026053001", date: "Today, 10:05 AM", status: "delivered", rating: 5,
    items: [
      { id: 13, qty: 2 }, { id: 32, qty: 1 }, { id: 21, qty: 1 },
    ],
    total: 196, address: "Flat 4B, Sunshine Apts, Andheri West, Mumbai",
    deliveredIn: "9 min",
  },
  {
    id: "SM2026052901", date: "Yesterday, 7:32 PM", status: "delivered", rating: 4,
    items: [
      { id: 23, qty: 1 }, { id: 18, qty: 1 }, { id: 17, qty: 2 },
    ],
    total: 318, address: "Flat 4B, Sunshine Apts, Andheri West, Mumbai",
    deliveredIn: "11 min",
  },
  {
    id: "SM2026052801", date: "28 May, 11:15 AM", status: "delivered", rating: 5,
    items: [
      { id: 35, qty: 1 }, { id: 34, qty: 1 },
    ],
    total: 590, address: "Flat 4B, Sunshine Apts, Andheri West, Mumbai",
    deliveredIn: "8 min",
  },
  {
    id: "SM2026052601", date: "26 May, 3:20 PM", status: "delivered", rating: 4,
    items: [
      { id: 1, qty: 2 }, { id: 3, qty: 1 }, { id: 8, qty: 1 }, { id: 19, qty: 1 },
    ],
    total: 157, address: "Flat 4B, Sunshine Apts, Andheri West, Mumbai",
    deliveredIn: "10 min",
  },
];

const STATUS_STEPS = [
  { key: "ordered",  label: "Confirmed",    Icon: CheckCircle },
  { key: "packed",   label: "Packed",       Icon: Package     },
  { key: "shipped",  label: "Out for Delivery", Icon: Truck   },
  { key: "delivered",label: "Delivered",    Icon: Home        },
];
const STATUS_IDX: Record<string, number> = { ordered: 0, packed: 1, shipped: 2, delivered: 3 };

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={12} className={s <= value ? "fill-amber-400 text-amber-400" : "text-gray-200"} />
      ))}
    </div>
  );
}

interface OrderCardProps {
  order: typeof ALL_ORDERS[0];
  onReorder: (order: typeof ALL_ORDERS[0]) => void;
}

function OrderCard({ order, onReorder }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false);
  const statusIdx = STATUS_IDX[order.status] ?? 3;

  const enrichedItems = order.items.map(({ id, qty }) => ({
    product: PRODUCTS.find(p => p.id === id)!,
    qty,
  })).filter(i => i.product);

  const savings = enrichedItems.reduce((s, { product, qty }) => s + (product.mrp - product.price) * qty, 0);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 cursor-pointer select-none"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Package size={18} className="text-green-700" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400">#{order.id}</p>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-gray-500">
              <Clock size={10} /> {order.date}
            </div>
            {order.deliveredIn && (
              <div className="flex items-center gap-1 mt-0.5 text-[10px] font-bold text-green-700">
                <Zap size={9} className="fill-green-600" /> Delivered in {order.deliveredIn}
              </div>
            )}
          </div>
        </div>
        <div className="text-right flex items-center gap-3">
          <div>
            <p className="font-black text-gray-900">₹{order.total}</p>
            {savings > 0 && <p className="text-[10px] text-green-600 font-semibold">Saved ₹{savings}</p>}
            {order.rating && <StarRating value={order.rating} />}
          </div>
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${order.status === "delivered" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
          <ChevronDown size={16} className={`text-gray-400 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </div>
      </div>

      {expanded && (
        <>
          {/* Tracking bar */}
          <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center">
              {STATUS_STEPS.map((step, i) => {
                const done   = i <= statusIdx;
                const active = i === statusIdx;
                return (
                  <div key={step.key} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${done ? "bg-green-600 border-green-600 text-white" : "bg-white border-gray-200 text-gray-300"} ${active ? "ring-2 ring-green-200 ring-offset-2" : ""}`}>
                        <step.Icon size={14} />
                      </div>
                      <span className={`text-[9px] font-bold whitespace-nowrap ${done ? "text-green-600" : "text-gray-300"}`}>{step.label}</span>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-1 mb-4 ${i < statusIdx ? "bg-green-500" : "bg-gray-200"}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items */}
          <div className="px-5 py-3 border-t border-gray-100 space-y-2">
            {enrichedItems.map(({ product, qty }) => (
              <div key={product.id} className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{product.name}</p>
                  <p className="text-xs text-gray-400">{product.weight} × {qty}</p>
                </div>
                <p className="font-bold text-gray-900 text-sm">₹{product.price * qty}</p>
              </div>
            ))}
          </div>

          {/* Footer actions */}
          <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between gap-3 flex-wrap">
            <p className="text-xs text-gray-400 truncate max-w-[55%] flex-1">📍 {order.address}</p>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 text-xs font-bold text-gray-500 border border-gray-200 px-3 py-2 rounded-xl hover:border-gray-300 transition-colors">
                <FileText size={12} /> Invoice
              </button>
              <button
                onClick={() => onReorder(order)}
                className="flex items-center gap-1.5 text-xs font-bold text-green-700 border-2 border-green-700 px-3 py-2 rounded-xl hover:bg-green-700 hover:text-white transition-colors"
              >
                <RotateCcw size={12} /> Reorder
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function Orders() {
  const { isLoggedIn, setLoginModalOpen } = useAuth();
  const { addToCart } = useCart();
  const [, setLocation] = useLocation();
  const [searchQ, setSearchQ] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [reorderDone, setReorderDone] = useState<string | null>(null);

  function handleReorder(order: typeof ALL_ORDERS[0]) {
    order.items.forEach(({ id, qty }) => {
      const product = PRODUCTS.find(p => p.id === id);
      if (product) for (let i = 0; i < qty; i++) addToCart(product);
    });
    setReorderDone(order.id);
    setTimeout(() => setReorderDone(null), 3000);
  }

  const filtered = ALL_ORDERS.filter(o => {
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    const matchQ      = !searchQ || o.id.toLowerCase().includes(searchQ.toLowerCase()) ||
                        o.items.some(({ id }) => PRODUCTS.find(p => p.id === id)?.name.toLowerCase().includes(searchQ.toLowerCase()));
    return matchStatus && matchQ;
  });

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-xl font-black text-gray-900 mb-2">Track Your Orders</h2>
        <p className="text-gray-400 mb-6">Log in to view your order history and reorder favourites.</p>
        <button
          onClick={() => setLoginModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
        >
          Login to View Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">My Orders</h1>
          <p className="text-sm text-gray-400 mt-0.5">{ALL_ORDERS.length} orders · All time</p>
        </div>
        <button
          onClick={() => setLocation("/")}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-colors"
        >
          + New Order
        </button>
      </div>

      {/* Reorder success toast */}
      {reorderDone && (
        <div className="mb-4 bg-green-700 text-white rounded-2xl px-5 py-3 flex items-center gap-3 shadow-lg">
          <CheckCircle size={18} className="flex-shrink-0" />
          <p className="font-semibold text-sm flex-1">Items added to cart! Open cart to checkout.</p>
          <button onClick={() => setReorderDone(null)}><X size={16} /></button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { val: ALL_ORDERS.length, label: "Total Orders", color: "text-blue-600"  },
          { val: `₹${ALL_ORDERS.reduce((s, o) => s + o.total, 0)}`, label: "Total Spent", color: "text-gray-900" },
          { val: "9.6 min", label: "Avg Delivery",  color: "text-green-600" },
        ].map(({ val, label, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <p className={`text-xl font-black ${color}`}>{val}</p>
            <p className="text-xs text-gray-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 flex items-center gap-2 bg-gray-100 focus-within:bg-white focus-within:border-orange-400 border-2 border-transparent rounded-xl px-3 py-2.5 transition-all">
          <Search size={15} className="text-gray-400 flex-shrink-0" />
          <input
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            placeholder="Search by item or order ID…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-400 text-gray-800"
          />
          {searchQ && <button onClick={() => setSearchQ("")}><X size={14} className="text-gray-400" /></button>}
        </div>
        <button
          onClick={() => setFilterOpen(f => !f)}
          className={`flex items-center gap-1.5 px-4 py-2.5 border-2 rounded-xl text-sm font-bold transition-colors ${filterOpen || statusFilter !== "all" ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
        >
          <Filter size={14} /> Filter
        </button>
      </div>

      {filterOpen && (
        <div className="flex gap-2 mb-4 flex-wrap">
          {["all", "delivered", "shipped", "packed", "ordered"].map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setFilterOpen(false); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all capitalize ${statusFilter === s ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
            >
              {s === "all" ? "All Orders" : s}
            </button>
          ))}
        </div>
      )}

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-3">🔍</div>
          <p className="font-bold text-gray-600">No orders found</p>
          <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(order => (
            <OrderCard key={order.id} order={order} onReorder={handleReorder} />
          ))}
        </div>
      )}
    </div>
  );
}
