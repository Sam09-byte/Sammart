import { useState } from "react";
import { useLocation } from "wouter";
import {
  User, MapPin, Package, Wallet, Gift, Star, ChevronRight,
  Edit2, Plus, Trash2, Check, Phone, Mail, LogOut, ShieldCheck,
  TrendingUp, Clock, Heart, Copy, CheckCircle2, X,
} from "lucide-react";
import { useAuth, type Address } from "@/context/AuthContext";

type Tab = "overview" | "addresses" | "wallet" | "settings";

export default function Profile() {
  const { user, isLoggedIn, logout, setLoginModalOpen, updateUser, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState<Tab>("overview");
  const [copied, setCopied] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [newAddr, setNewAddr] = useState({ label: "Home", name: "", phone: "", line: "", city: "", pincode: "" });

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <User size={40} className="text-orange-400" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">My Account</h2>
        <p className="text-gray-400 mb-8">Log in to view orders, manage addresses, and track your savings.</p>
        <button
          onClick={() => setLoginModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2"
        >
          Login / Sign Up <ChevronRight size={16} />
        </button>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[["🛵", "10 Min Delivery"], ["💰", "Save Every Day"], ["🎁", "₹50 Welcome Cash"]].map(([e, l]) => (
            <div key={l} className="bg-gray-50 rounded-xl p-3">
              <div className="text-2xl mb-1">{e}</div>
              <div className="text-xs font-semibold text-gray-500">{l}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function copyReferral() {
    navigator.clipboard.writeText(user!.referralCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function saveEditName() {
    if (editName.trim()) updateUser({ name: editName.trim() });
    setEditingName(false);
  }

  function submitNewAddr() {
    if (!newAddr.name || !newAddr.line || !newAddr.pincode) return;
    addAddress({ ...newAddr, isDefault: user!.addresses.length === 0 });
    setNewAddr({ label: "Home", name: "", phone: "", line: "", city: "", pincode: "" });
    setShowAddAddr(false);
  }

  const TABS: { key: Tab; label: string; icon: typeof User }[] = [
    { key: "overview",   label: "Overview",  icon: User    },
    { key: "addresses",  label: "Addresses", icon: MapPin  },
    { key: "wallet",     label: "Wallet",    icon: Wallet  },
    { key: "settings",   label: "Settings",  icon: Edit2   },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero card */}
      <div className="bg-gradient-to-br from-gray-900 via-green-950 to-green-900 rounded-3xl p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-orange-900/30 flex-shrink-0">
          {user!.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && saveEditName()}
                  autoFocus
                  className="bg-white/15 border border-white/30 text-white rounded-lg px-3 py-1.5 text-lg font-bold outline-none"
                />
                <button onClick={saveEditName} className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <Check size={14} className="text-white" />
                </button>
                <button onClick={() => setEditingName(false)} className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <X size={14} className="text-white" />
                </button>
              </div>
            ) : (
              <>
                <h1 className="text-2xl font-black text-white">{user!.name}</h1>
                <button onClick={() => { setEditName(user!.name); setEditingName(true); }} className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Edit2 size={12} className="text-white/70" />
                </button>
              </>
            )}
          </div>
          <p className="text-white/50 text-sm mt-0.5">+91 {user!.phone} · Member since {user!.joinedDate}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star size={10} className="fill-orange-300" /> Sammart Plus
            </span>
            <span className="bg-white/10 text-white/70 text-xs font-semibold px-3 py-1 rounded-full">
              {user!.totalOrders} orders placed
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-3xl font-black text-yellow-400">₹{user!.walletBalance}</div>
          <div className="text-white/50 text-xs mt-0.5">Wallet Balance</div>
          <button
            onClick={() => setTab("wallet")}
            className="mt-2 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors font-semibold"
          >
            Add Money
          </button>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { icon: Package,    color: "text-blue-500",   bg: "bg-blue-50",   val: user!.totalOrders, label: "Total Orders"   },
          { icon: TrendingUp, color: "text-green-600",  bg: "bg-green-50",  val: `₹${user!.totalSaved}`, label: "Total Saved" },
          { icon: Clock,      color: "text-orange-500", bg: "bg-orange-50", val: "10 min", label: "Avg Delivery" },
        ].map(({ icon: Icon, color, bg, val, label }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col items-center text-center shadow-sm">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-2`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-xl font-black text-gray-900">{val}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${tab === key ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === "overview" && (
        <div className="space-y-4">
          {/* Quick actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Package, label: "My Orders",      color: "from-blue-500 to-indigo-500", action: () => setLocation("/orders") },
              { icon: Heart,   label: "Saved Items",    color: "from-pink-500 to-rose-500",   action: () => {} },
              { icon: Gift,    label: "Refer & Earn",   color: "from-purple-500 to-violet-500", action: () => setTab("wallet") },
              { icon: ShieldCheck, label: "Help & FAQs", color: "from-teal-500 to-emerald-500", action: () => {} },
            ].map(({ icon: Icon, label, color, action }) => (
              <button
                key={label}
                onClick={action}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col items-center gap-2 text-center hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <div className={`w-11 h-11 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-sm`}>
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-xs font-bold text-gray-700">{label}</span>
              </button>
            ))}
          </div>

          {/* Referral card */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-black text-lg mb-1">🎁 Refer & Earn ₹100</p>
              <p className="text-white/70 text-xs">Share your code. You get ₹100, friend gets ₹50 on first order.</p>
            </div>
            <div className="flex-shrink-0 text-right">
              <div className="bg-white/20 border border-dashed border-white/40 rounded-xl px-4 py-2 font-black text-white tracking-widest text-sm mb-2">
                {user!.referralCode}
              </div>
              <button
                onClick={copyReferral}
                className="flex items-center gap-1 text-xs text-white/80 hover:text-white transition-colors font-semibold"
              >
                {copied ? <><CheckCircle2 size={12} /> Copied!</> : <><Copy size={12} /> Copy Code</>}
              </button>
            </div>
          </div>

          {/* Contact info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-black text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              {[
                { Icon: Phone, label: "Mobile", val: `+91 ${user!.phone}`, editable: false },
                { Icon: Mail,  label: "Email",  val: user!.email || "Add email address", editable: true, empty: !user!.email },
              ].map(({ Icon, label, val, editable, empty }) => (
                <div key={label} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 font-semibold">{label}</p>
                    <p className={`text-sm font-bold ${empty ? "text-orange-400" : "text-gray-800"}`}>{val}</p>
                  </div>
                  {editable && (
                    <button className="text-xs text-orange-500 font-bold hover:underline">
                      {empty ? "Add" : "Edit"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── ADDRESSES ── */}
      {tab === "addresses" && (
        <div className="space-y-4">
          {user!.addresses.map(addr => (
            <div key={addr.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-orange-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="text-sm font-black text-gray-900">{addr.label}</span>
                      {addr.isDefault && (
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Default</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-700">{addr.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{addr.line}, {addr.city} – {addr.pincode}</p>
                    <p className="text-xs text-gray-400">📞 {addr.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!addr.isDefault && (
                    <button
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-xs text-blue-500 font-semibold hover:underline whitespace-nowrap"
                    >
                      Set Default
                    </button>
                  )}
                  <button
                    onClick={() => removeAddress(addr.id)}
                    className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors"
                  >
                    <Trash2 size={13} className="text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add address form */}
          {showAddAddr ? (
            <div className="bg-white rounded-2xl border-2 border-orange-200 shadow-sm p-5">
              <h3 className="font-black text-gray-900 mb-4">New Address</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Label */}
                <div className="sm:col-span-2 flex gap-2">
                  {["Home", "Work", "Other"].map(l => (
                    <button
                      key={l}
                      onClick={() => setNewAddr(a => ({ ...a, label: l }))}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${newAddr.label === l ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200 text-gray-500"}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                {[
                  { key: "name",    placeholder: "Contact name",   label: "Name *" },
                  { key: "phone",   placeholder: "10-digit mobile", label: "Phone *" },
                  { key: "line",    placeholder: "Flat, street, area", label: "Address *" },
                  { key: "city",    placeholder: "City",            label: "City" },
                  { key: "pincode", placeholder: "6-digit pincode", label: "Pincode *" },
                ].map(f => (
                  <div key={f.key} className={f.key === "line" ? "sm:col-span-2" : ""}>
                    <label className="text-xs font-bold text-gray-500 block mb-1">{f.label}</label>
                    <input
                      type="text"
                      value={newAddr[f.key as keyof typeof newAddr]}
                      onChange={e => setNewAddr(a => ({ ...a, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 focus:border-orange-400 rounded-xl text-sm outline-none transition-colors"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={submitNewAddr} className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 rounded-xl text-sm transition-colors">
                  Save Address
                </button>
                <button onClick={() => setShowAddAddr(false)} className="px-4 py-2.5 border-2 border-gray-200 text-gray-500 font-bold rounded-xl text-sm hover:border-gray-300 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddAddr(true)}
              className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 hover:border-orange-400 hover:bg-orange-50 text-gray-400 hover:text-orange-500 rounded-2xl py-5 font-bold text-sm transition-all"
            >
              <Plus size={18} /> Add New Address
            </button>
          )}
        </div>
      )}

      {/* ── WALLET ── */}
      {tab === "wallet" && (
        <div className="space-y-4">
          {/* Balance */}
          <div className="bg-gradient-to-br from-green-700 to-teal-700 rounded-3xl p-6 text-white">
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Sammart Wallet</p>
            <p className="text-5xl font-black mt-2 mb-1">₹{user!.walletBalance}</p>
            <p className="text-white/60 text-sm">Available balance</p>
            <div className="flex gap-2 mt-5">
              {["₹50", "₹100", "₹200", "₹500"].map(amt => (
                <button key={amt} className="bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-sm px-4 py-2 rounded-xl transition-colors">
                  +{amt}
                </button>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-black text-gray-900 mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {[
                { label: "Welcome Bonus",       date: "30 May",    amt: "+₹50",  color: "text-green-600"  },
                { label: "Order #SM2026052301", date: "30 May",    amt: "-₹196", color: "text-gray-900"   },
                { label: "Referral Reward",     date: "28 May",    amt: "+₹100", color: "text-green-600"  },
                { label: "Cashback — SNACK50",  date: "26 May",    amt: "+₹23",  color: "text-green-600"  },
                { label: "Order #SM2026052201", date: "22 May",    amt: "-₹318", color: "text-gray-900"   },
              ].map((t, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{t.label}</p>
                    <p className="text-xs text-gray-400">{t.date}</p>
                  </div>
                  <p className={`font-black text-sm ${t.color}`}>{t.amt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── SETTINGS ── */}
      {tab === "settings" && (
        <div className="space-y-3">
          {[
            { icon: ShieldCheck, label: "Privacy & Security", sub: "Manage data and permissions"     },
            { icon: Package,     label: "Notification Preferences", sub: "Order updates, offers"     },
            { icon: Heart,       label: "Dietary Preferences", sub: "Veg, Vegan, Gluten-Free…"       },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:border-orange-200 transition-colors">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-800">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </div>
          ))}

          <button
            onClick={() => { logout(); setLocation("/"); }}
            className="w-full flex items-center justify-center gap-2 border-2 border-red-200 text-red-500 font-bold py-3.5 rounded-2xl hover:bg-red-50 transition-colors text-sm mt-2"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      )}
    </div>
  );
}
