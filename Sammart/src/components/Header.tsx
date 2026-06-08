import { useState } from "react";
import { Link, useLocation } from "wouter";
import { MapPin, Search, ShoppingCart, Zap, ChevronDown, X, User, Package, LogOut, Flame } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import CartPanel from "./CartPanel";

const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Gwalior", "Ahmedabad", "Jaipur", "Surat"];

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const { totalItems, city, setCity } = useCart();
  const { isLoggedIn, user, logout, setLoginModalOpen } = useAuth();
  const [, setLocation] = useLocation();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQ.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQ.trim())}`);
    }
  }

  return (
    <>
      {/* Top notice bar */}
      <div className="bg-orange-500 text-white text-center py-1.5 text-xs font-semibold tracking-wide">
        Free delivery on first order &nbsp;|&nbsp; Use code&nbsp;
        <span className="bg-yellow-300 text-gray-900 px-1.5 py-0.5 rounded font-black text-[11px]">SAMMART50</span>
        &nbsp;for 50% off
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3 py-3">

          {/* Logo */}
          <Link href="/" data-testid="link-logo" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center shadow-sm">
              <Zap size={20} className="text-white fill-white" />
            </div>
            <span className="text-xl font-black text-gray-900 tracking-tight hidden sm:block">
              Sam<span className="text-orange-500">mart</span>
            </span>
          </Link>

          {/* 10-min badge */}
          <div className="hidden md:flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 text-xs font-bold text-green-800 flex-shrink-0">
            <Zap size={12} className="fill-green-600 text-green-600" />
            10 Min Delivery
          </div>

          {/* Deals link */}
          <Link
            href="/deals"
            className="hidden md:flex items-center gap-1.5 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white rounded-lg px-3 py-1.5 text-xs font-black transition-all flex-shrink-0 shadow-sm"
          >
            <Flame size={12} className="fill-white" />
            Deals
          </Link>

          {/* City picker */}
          <button
            data-testid="btn-city-picker"
            onClick={() => setCityOpen(true)}
            className="hidden sm:flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium hover:border-orange-400 transition-colors flex-shrink-0"
          >
            <MapPin size={14} className="text-orange-500" />
            <span className="text-gray-500 text-xs">Deliver to</span>
            <span className="font-bold text-gray-900">{city}</span>
            <ChevronDown size={12} className="text-gray-400" />
          </button>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 flex items-center bg-gray-100 rounded-xl border-2 border-transparent focus-within:border-orange-400 focus-within:bg-white transition-all">
            <Search size={16} className="ml-3 text-gray-400 flex-shrink-0" />
            <input
              data-testid="input-search"
              type="search"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Search for groceries, snacks, dairy..."
              className="flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-gray-400"
            />
          </form>

          {/* User / Login */}
          {isLoggedIn && user ? (
            <div className="relative flex-shrink-0">
              <button
                onClick={() => setProfileOpen(p => !p)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-xl px-3 py-2 transition-colors"
              >
                <div className="w-7 h-7 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                  {user.avatar}
                </div>
                <span className="hidden sm:block text-sm font-bold text-gray-800 max-w-[80px] truncate">{user.name.split(" ")[0]}</span>
                <ChevronDown size={12} className="text-gray-400 hidden sm:block" />
              </button>

              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    <div className="px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 border-b border-gray-100">
                      <p className="font-black text-gray-900 text-sm">{user.name}</p>
                      <p className="text-xs text-gray-400">+91 {user.phone}</p>
                      <p className="text-xs font-bold text-green-600 mt-0.5">💰 Wallet: ₹{user.walletBalance}</p>
                    </div>
                    {[
                      { icon: User,    label: "My Profile",    action: () => { setProfileOpen(false); setLocation("/profile"); } },
                      { icon: Package, label: "My Orders",     action: () => { setProfileOpen(false); setLocation("/orders");  } },
                      { icon: LogOut,  label: "Log Out",       action: () => { setProfileOpen(false); logout(); },              danger: true },
                    ].map(({ icon: Icon, label, action, danger }) => (
                      <button
                        key={label}
                        onClick={action}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors hover:bg-gray-50 ${danger ? "text-red-500 hover:bg-red-50" : "text-gray-700"}`}
                      >
                        <Icon size={15} /> {label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={() => setLoginModalOpen(true)}
              className="hidden sm:flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-2.5 rounded-xl text-sm transition-colors flex-shrink-0"
            >
              <User size={15} /> Login
            </button>
          )}

          {/* Cart */}
          <button
            data-testid="btn-cart"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm transition-colors flex-shrink-0"
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:block">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-green-600 text-white w-5 h-5 rounded-full text-xs font-black flex items-center justify-center border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Cart panel */}
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* City modal */}
      {cityOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <MapPin size={18} className="text-orange-500" /> Select Your City
              </h3>
              <button onClick={() => setCityOpen(false)} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <X size={14} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map(c => (
                <button
                  key={c}
                  data-testid={`btn-city-${c}`}
                  onClick={() => { setCity(c); setCityOpen(false); }}
                  className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${c === city ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-700 hover:border-orange-300 hover:bg-orange-50"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
