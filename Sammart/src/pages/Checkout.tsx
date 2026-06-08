import { useState } from "react";
import { useLocation } from "wouter";
import {
  MapPin, Phone, User, Zap, ChevronRight,
  CheckCircle2, Copy, Smartphone, Banknote, Lock, ArrowLeft,
} from "lucide-react";
import { useCart, FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";

type Step = "address" | "payment" | "success";
type PayMethod = "upi" | "cod";

const UPI_OPTIONS = [
  { id: "phonepay", label: "PhonePe",    color: "#5f259f", icon: "📱" },
  { id: "googlepay",label: "Google Pay", color: "#4285F4", icon: "💳" },
  { id: "paytm",    label: "Paytm",      color: "#00BAF2", icon: "💰" },
  { id: "other",    label: "Other UPI",  color: "#FF6B00", icon: "🏦" },
];

export default function Checkout() {
  const { cart, clearCart, city } = useCart();
  const [, setLocation] = useLocation();
  const [step, setStep]   = useState<Step>("address");
  const [payMethod, setPayMethod] = useState<PayMethod>("upi");
  const [upiApp, setUpiApp] = useState("phonepay");
  const [upiId, setUpiId] = useState("");
  const [orderId] = useState("SM" + Date.now().toString().slice(-8));

  const [form, setForm] = useState({
    name: "", phone: "", address: "", landmark: "", city: city, pincode: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const items = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id))!, qty }))
    .filter(i => i.product);

  const subtotal  = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const savings   = items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.qty, 0);
  const delivery  = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total     = subtotal + delivery;

  if (items.length === 0 && step !== "success") {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-black text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-6">Add some items before checking out!</p>
        <button
          onClick={() => setLocation("/")}
          className="bg-orange-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  function validateAddress() {
    const e: Record<string, string> = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit mobile number";
    if (!form.address.trim()) e.address = "Address is required";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter valid 6-digit pincode";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function placeOrder() {
    clearCart();
    setStep("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ───── STEP: SUCCESS ───── */
  if (step === "success") {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <CheckCircle2 size={48} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-black text-gray-900 mb-2">Order Placed!</h1>
        <p className="text-gray-500 mb-1">Order ID: <strong className="text-gray-800">{orderId}</strong></p>
        <p className="text-gray-500 mb-6">
          Delivering to <strong>{form.address || city}</strong> in <span className="text-green-700 font-black">10 minutes</span>
        </p>

        {/* Tracking */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6 text-left">
          <p className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Zap size={16} className="text-orange-500 fill-orange-500" /> Live Order Tracking
          </p>
          {[
            { label: "Order Confirmed", time: "Just now",     done: true  },
            { label: "Being Packed",    time: "~2 min",       done: false },
            { label: "Out for Delivery",time: "~5 min",       done: false },
            { label: "Delivered",       time: "~10 min",      done: false },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 mb-3 last:mb-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${s.done ? "bg-green-600" : "bg-gray-100"}`}>
                {s.done ? <CheckCircle2 size={16} className="text-white" /> : <span className="w-2 h-2 bg-gray-300 rounded-full" />}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-bold ${s.done ? "text-gray-900" : "text-gray-400"}`}>{s.label}</p>
              </div>
              <p className="text-xs text-gray-400">{s.time}</p>
            </div>
          ))}
        </div>

        {/* Payment summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6 text-left">
          <p className="font-bold text-gray-900 mb-3">Payment</p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Method</span>
            <span className="font-semibold capitalize">{payMethod === "upi" ? `UPI · ${UPI_OPTIONS.find(u => u.id === upiApp)?.label}` : "Cash on Delivery"}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-gray-500">Amount Paid</span>
            <span className="font-black text-green-700">₹{total}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setLocation("/orders")}
            className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:border-gray-300 transition-colors text-sm"
          >
            View Orders
          </button>
          <button
            onClick={() => setLocation("/")}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors text-sm"
          >
            Shop More
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Back */}
      <button
        onClick={() => step === "payment" ? setStep("address") : setLocation("/")}
        className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> {step === "payment" ? "Back to Address" : "Continue Shopping"}
      </button>

      <h1 className="text-2xl font-black text-gray-900 mb-6">Checkout</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[
          { key: "address", label: "Address" },
          { key: "payment", label: "Payment" },
          { key: "success", label: "Confirmed" },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              step === s.key ? "bg-orange-500 text-white" :
              (step === "payment" && i === 0) || step === "success" ? "bg-green-100 text-green-700" :
              "bg-gray-100 text-gray-400"
            }`}>
              {((step === "payment" && i === 0) || step === "success") && <CheckCircle2 size={12} />}
              {s.label}
            </div>
            {i < 2 && <div className="w-8 h-0.5 bg-gray-200" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── LEFT PANEL ── */}
        <div className="lg:col-span-2 space-y-5">

          {/* ── ADDRESS STEP ── */}
          {step === "address" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-black text-gray-900 text-lg mb-5 flex items-center gap-2">
                <MapPin size={18} className="text-orange-500" /> Delivery Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      data-testid="input-name"
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Rahul Sharma"
                      className={`w-full pl-9 pr-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-colors ${errors.name ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400"}`}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                {/* Phone */}
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Mobile Number *</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      data-testid="input-phone"
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/, "").slice(0, 10) }))}
                      placeholder="9876543210"
                      className={`w-full pl-9 pr-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-colors ${errors.phone ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400"}`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Full Address *</label>
                  <textarea
                    data-testid="input-address"
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    placeholder="Flat / House No., Building Name, Street, Area..."
                    rows={2}
                    className={`w-full px-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-colors resize-none ${errors.address ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400"}`}
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                {/* Landmark */}
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Landmark (optional)</label>
                  <input
                    data-testid="input-landmark"
                    type="text"
                    value={form.landmark}
                    onChange={e => setForm(f => ({ ...f, landmark: e.target.value }))}
                    placeholder="Near SBI ATM, Metro Gate 2..."
                    className="w-full px-3 py-2.5 border-2 border-gray-200 focus:border-orange-400 rounded-xl text-sm outline-none transition-colors"
                  />
                </div>
                {/* Pincode */}
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1.5">Pincode *</label>
                  <input
                    data-testid="input-pincode"
                    type="text"
                    value={form.pincode}
                    onChange={e => setForm(f => ({ ...f, pincode: e.target.value.replace(/\D/, "").slice(0, 6) }))}
                    placeholder="400001"
                    className={`w-full px-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-colors ${errors.pincode ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400"}`}
                  />
                  {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                </div>
              </div>

              {/* Delivery slot */}
              <div className="mt-5 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                <Zap size={18} className="text-green-700 fill-green-700 flex-shrink-0" />
                <div>
                  <p className="text-sm font-black text-green-800">Express Delivery · 10 Minutes</p>
                  <p className="text-xs text-green-600 mt-0.5">Your items will be packed and dispatched immediately</p>
                </div>
              </div>

              <button
                data-testid="btn-continue-to-payment"
                onClick={() => { if (validateAddress()) setStep("payment"); }}
                className="w-full mt-5 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                Continue to Payment <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* ── PAYMENT STEP ── */}
          {step === "payment" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-black text-gray-900 text-lg mb-5 flex items-center gap-2">
                <Lock size={18} className="text-orange-500" /> Payment Method
              </h2>

              {/* Method selector */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <button
                  data-testid="btn-pay-upi"
                  onClick={() => setPayMethod("upi")}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl transition-all ${payMethod === "upi" ? "border-orange-500 bg-orange-50" : "border-gray-200 hover:border-gray-300"}`}
                >
                  <Smartphone size={20} className={payMethod === "upi" ? "text-orange-500" : "text-gray-400"} />
                  <div className="text-left">
                    <p className={`text-sm font-bold ${payMethod === "upi" ? "text-orange-700" : "text-gray-700"}`}>UPI / Wallet</p>
                    <p className="text-[11px] text-gray-400">PhonePe, GPay, Paytm</p>
                  </div>
                  {payMethod === "upi" && <CheckCircle2 size={16} className="ml-auto text-orange-500" />}
                </button>
                <button
                  data-testid="btn-pay-cod"
                  onClick={() => setPayMethod("cod")}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl transition-all ${payMethod === "cod" ? "border-orange-500 bg-orange-50" : "border-gray-200 hover:border-gray-300"}`}
                >
                  <Banknote size={20} className={payMethod === "cod" ? "text-orange-500" : "text-gray-400"} />
                  <div className="text-left">
                    <p className={`text-sm font-bold ${payMethod === "cod" ? "text-orange-700" : "text-gray-700"}`}>Cash on Delivery</p>
                    <p className="text-[11px] text-gray-400">Pay when delivered</p>
                  </div>
                  {payMethod === "cod" && <CheckCircle2 size={16} className="ml-auto text-orange-500" />}
                </button>
              </div>

              {/* UPI options */}
              {payMethod === "upi" && (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Choose UPI App</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {UPI_OPTIONS.map(u => (
                      <button
                        key={u.id}
                        data-testid={`btn-upi-${u.id}`}
                        onClick={() => setUpiApp(u.id)}
                        className={`flex flex-col items-center gap-1.5 p-3 border-2 rounded-xl transition-all text-xs font-bold ${upiApp === u.id ? "border-orange-500 bg-orange-50 text-orange-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                      >
                        <span className="text-2xl">{u.icon}</span>
                        {u.label}
                      </button>
                    ))}
                  </div>

                  {upiApp === "other" && (
                    <div>
                      <label className="text-xs font-bold text-gray-500 block mb-1.5">Your UPI ID</label>
                      <div className="flex gap-2">
                        <input
                          data-testid="input-upi-id"
                          type="text"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="yourname@upi"
                          className="flex-1 px-3 py-2.5 border-2 border-gray-200 focus:border-orange-400 rounded-xl text-sm outline-none"
                        />
                        <button className="px-3 py-2.5 bg-gray-100 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-200 flex items-center gap-1 transition-colors">
                          <Copy size={12} /> Verify
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-700 font-semibold flex items-center gap-2">
                    <Lock size={12} /> Your payment is 100% secure and encrypted
                  </div>
                </div>
              )}

              {/* COD info */}
              {payMethod === "cod" && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm">
                  <p className="font-bold text-amber-800 mb-1">Cash on Delivery</p>
                  <ul className="text-amber-700 text-xs space-y-1">
                    <li>• Keep exact change of ₹{total} ready</li>
                    <li>• Our delivery partner will collect cash at your doorstep</li>
                    <li>• You can also pay via UPI QR code at delivery</li>
                  </ul>
                </div>
              )}

              <button
                data-testid="btn-place-order"
                onClick={placeOrder}
                className="w-full mt-5 bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-700/20 text-base"
              >
                {payMethod === "upi" ? "Pay Now" : "Place Order"} · ₹{total}
                <ChevronRight size={18} />
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">
                🔒 Secured by Sammart · 256-bit SSL Encryption
              </p>
            </div>
          )}
        </div>

        {/* ── ORDER SUMMARY ── */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
            <h3 className="font-black text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4 max-h-56 overflow-y-auto">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display="none"; }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 leading-tight truncate">{product.name}</p>
                    <p className="text-[11px] text-gray-400">{product.weight} × {qty}</p>
                  </div>
                  <p className="text-sm font-black text-gray-900 flex-shrink-0">₹{product.price * qty}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-gray-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery</span>
                <span className={delivery === 0 ? "text-green-700 font-bold" : ""}>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-green-700 font-semibold text-xs">
                  <span>You save</span><span>-₹{savings}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-base text-gray-900 border-t border-gray-100 pt-2 mt-1">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>

            {/* Delivery note */}
            <div className="mt-4 bg-green-50 rounded-xl p-3 flex items-center gap-2 text-xs font-semibold text-green-800">
              <Zap size={13} className="fill-green-600 text-green-600 flex-shrink-0" />
              {delivery === 0
                ? "🎉 You've unlocked FREE delivery!"
                : `Add ₹${FREE_DELIVERY_THRESHOLD - subtotal} more for FREE delivery`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
