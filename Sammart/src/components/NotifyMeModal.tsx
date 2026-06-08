import { useState, useEffect } from "react";
import { X, Bell, CheckCircle2, Phone, Mail, Loader2, Zap } from "lucide-react";
import { useNotifyMe } from "@/context/NotifyMeContext";
import { useAuth } from "@/context/AuthContext";
import { PRODUCTS } from "@/data/products";

type Step = "form" | "success";

export default function NotifyMeModal() {
  const { pendingProductId, closeNotifyMe, subscribe, isSubscribed } = useNotifyMe();
  const { user } = useAuth();

  const [step, setStep] = useState<Step>("form");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const product = pendingProductId != null ? PRODUCTS.find(p => p.id === pendingProductId) : null;
  const alreadyDone = pendingProductId != null ? isSubscribed(pendingProductId) : false;

  useEffect(() => {
    if (pendingProductId == null) {
      setStep("form");
      setPhone("");
      setEmail("");
      setPhoneErr("");
      setImgError(false);
    } else {
      setPhone(user?.phone ?? "");
      setEmail(user?.email ?? "");
      setStep(alreadyDone ? "success" : "form");
    }
  }, [pendingProductId, user, alreadyDone]);

  if (!pendingProductId || !product) return null;

  function validate() {
    if (!/^\d{10}$/.test(phone.replace(/\s/g, ""))) {
      setPhoneErr("Enter a valid 10-digit mobile number");
      return false;
    }
    setPhoneErr("");
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 900));
    subscribe(product!.id, phone.replace(/\s/g, ""), email);
    setSubmitting(false);
    setStep("success");
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4" onClick={closeNotifyMe}>
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header strip */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center">
              <Bell size={16} className="text-white fill-white" />
            </div>
            <div>
              <p className="text-white font-black text-sm">Notify Me</p>
              <p className="text-white/60 text-xs">Get alerted when back in stock</p>
            </div>
          </div>
          <button onClick={closeNotifyMe} className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
            <X size={14} className="text-white" />
          </button>
        </div>

        {/* Product strip */}
        <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 border-b border-gray-100">
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
            {product.image && !imgError ? (
              <img src={product.image} alt={product.name} onError={() => setImgError(true)}
                className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl">{product.emoji}</div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{product.brand}</p>
            <p className="font-bold text-gray-900 text-sm leading-tight truncate">{product.name}</p>
            <p className="text-xs text-gray-500">{product.weight}</p>
          </div>
          <span className="bg-red-100 text-red-600 text-[10px] font-black px-2.5 py-1 rounded-full flex-shrink-0">
            Out of Stock
          </span>
        </div>

        <div className="px-5 py-5">
          {step === "success" ? (
            /* ── Success state ── */
            <div className="flex flex-col items-center text-center py-4 gap-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 size={32} className="text-green-600 fill-green-100 stroke-green-600" />
              </div>
              <div>
                <p className="font-black text-gray-900 text-lg">You're on the list!</p>
                <p className="text-gray-500 text-sm mt-1">
                  We'll text&nbsp;
                  <span className="font-bold text-gray-800">+91 {phone}</span>&nbsp;
                  the moment <span className="font-bold text-gray-800">{product.name}</span> is back.
                </p>
              </div>
              <div className="w-full bg-orange-50 border border-orange-200 rounded-2xl p-3 text-left mt-1">
                <div className="flex items-center gap-2 text-orange-700 mb-1">
                  <Zap size={13} className="fill-orange-500 text-orange-500 flex-shrink-0" />
                  <p className="text-xs font-bold">Usually restocked in 24–48 hours</p>
                </div>
                <p className="text-xs text-orange-600/80">We work directly with local farms and warehouses to restock fast.</p>
              </div>
              <button
                onClick={closeNotifyMe}
                className="w-full bg-gray-900 hover:bg-gray-700 text-white font-bold py-3 rounded-xl transition-colors mt-1"
              >
                Got it, thanks!
              </button>
            </div>
          ) : (
            /* ── Form state ── */
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <p className="text-gray-700 text-sm font-semibold mb-3">
                  Where should we send the alert?
                </p>

                {/* Phone */}
                <div className="mb-3">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className={`flex items-center gap-2 bg-gray-50 border-2 rounded-xl px-3 py-2.5 transition-colors ${phoneErr ? "border-red-400 bg-red-50" : "border-gray-200 focus-within:border-orange-400 focus-within:bg-white"}`}>
                    <Phone size={15} className={phoneErr ? "text-red-400" : "text-gray-400"} />
                    <span className="text-gray-500 text-sm font-semibold">+91</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => { setPhone(e.target.value); setPhoneErr(""); }}
                      placeholder="98765 43210"
                      maxLength={10}
                      className="flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-gray-300"
                      autoFocus
                    />
                  </div>
                  {phoneErr && <p className="text-xs text-red-500 font-semibold mt-1">{phoneErr}</p>}
                </div>

                {/* Email (optional) */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Email <span className="text-gray-300 font-normal normal-case">(optional)</span>
                  </label>
                  <div className="flex items-center gap-2 bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-orange-400 focus-within:bg-white transition-colors">
                    <Mail size={15} className="text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="flex-1 bg-transparent text-sm font-semibold outline-none placeholder:text-gray-300"
                    />
                  </div>
                </div>
              </div>

              {/* What you get */}
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3 space-y-1.5">
                {[
                  "One SMS + email when stock is restored",
                  "No spam — unsubscribe any time",
                  "Alert sent within 5 minutes of restock",
                ].map(txt => (
                  <div key={txt} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-blue-500 fill-blue-100 stroke-blue-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-blue-700 font-semibold">{txt}</p>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:opacity-70 text-white font-black py-3 rounded-xl transition-all shadow-md shadow-orange-200"
              >
                {submitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Setting up alert…</>
                ) : (
                  <><Bell size={15} className="fill-white" /> Notify Me When Available</>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
