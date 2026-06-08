import { useState, useRef, useEffect } from "react";
import { X, Phone, ArrowRight, CheckCircle2, Zap, ShieldCheck, Gift } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type Step = "phone" | "otp" | "name";

export default function LoginModal() {
  const { loginModalOpen, setLoginModalOpen, login } = useAuth();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [name, setName] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [timer, setTimer] = useState(0);
  const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    if (!loginModalOpen) {
      setStep("phone");
      setPhone("");
      setOtp(["", "", "", ""]);
      setName("");
      setSending(false);
      setVerifying(false);
    }
  }, [loginModalOpen]);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(t => t - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  function sendOtp() {
    if (phone.length !== 10) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setIsNew(phone !== "9876543210" && phone !== "9999999999");
      setStep("otp");
      setTimer(30);
      setTimeout(() => otpRefs[0].current?.focus(), 100);
    }, 1200);
  }

  function handleOtpChange(i: number, val: string) {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 3) otpRefs[i + 1].current?.focus();
    if (next.every(d => d)) {
      setTimeout(() => verifyOtp(next.join("")), 200);
    }
  }

  function handleOtpKeyDown(i: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      otpRefs[i - 1].current?.focus();
    }
  }

  function verifyOtp(code: string) {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      if (isNew) {
        setStep("name");
      } else {
        login(phone);
      }
    }, 1000);
  }

  function finishSignup() {
    if (!name.trim()) return;
    login(phone, name.trim());
  }

  if (!loginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setLoginModalOpen(false)} />

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Top gradient bar */}
        <div className="h-1.5 bg-gradient-to-r from-orange-500 via-yellow-400 to-green-500" />

        {/* Close */}
        <button
          onClick={() => setLoginModalOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors z-10"
        >
          <X size={14} />
        </button>

        <div className="px-7 py-7">
          {/* Logo + tagline */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center shadow-md shadow-orange-200">
              <Zap size={20} className="text-white fill-white" />
            </div>
            <div>
              <div className="text-lg font-black text-gray-900 leading-tight">
                Sam<span className="text-orange-500">mart</span>
              </div>
              <div className="text-[10px] text-gray-400 font-semibold">10 min delivery</div>
            </div>
          </div>

          {/* STEP: PHONE */}
          {step === "phone" && (
            <>
              <h2 className="text-xl font-black text-gray-900 mb-1">Login or Sign Up</h2>
              <p className="text-sm text-gray-400 mb-6">Enter your mobile to get started</p>

              <div className="mb-4">
                <label className="text-xs font-bold text-gray-500 block mb-2">Mobile Number</label>
                <div className="flex items-center border-2 border-gray-200 focus-within:border-orange-400 rounded-xl overflow-hidden transition-colors">
                  <div className="flex items-center gap-2 px-3 py-3 bg-gray-50 border-r border-gray-200 text-sm font-semibold text-gray-600 flex-shrink-0">
                    🇮🇳 +91
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/, "").slice(0, 10))}
                    onKeyDown={e => e.key === "Enter" && sendOtp()}
                    placeholder="Enter 10-digit number"
                    autoFocus
                    className="flex-1 px-3 py-3 outline-none text-sm text-gray-900 bg-white"
                  />
                </div>
              </div>

              <button
                onClick={sendOtp}
                disabled={phone.length !== 10 || sending}
                className="w-full bg-orange-500 disabled:bg-gray-200 disabled:text-gray-400 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
              >
                {sending ? (
                  <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending OTP…</span>
                ) : (
                  <>Get OTP <ArrowRight size={16} /></>
                )}
              </button>

              {/* Perks */}
              <div className="mt-6 space-y-2">
                {[
                  { icon: Gift, text: "₹50 welcome cashback for new users" },
                  { icon: ShieldCheck, text: "100% secure · OTP verified login" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-gray-400">
                    <Icon size={13} className="text-green-500 flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-gray-300 text-center mt-4">
                By continuing, you agree to our <span className="underline cursor-pointer">Terms</span> & <span className="underline cursor-pointer">Privacy Policy</span>
              </p>
            </>
          )}

          {/* STEP: OTP */}
          {step === "otp" && (
            <>
              <h2 className="text-xl font-black text-gray-900 mb-1">Verify OTP</h2>
              <p className="text-sm text-gray-400 mb-1">
                Sent to <strong className="text-gray-700">+91 {phone}</strong>
              </p>
              <button onClick={() => setStep("phone")} className="text-xs text-orange-500 font-semibold mb-6 hover:underline">
                Change number
              </button>

              {/* OTP boxes */}
              <div className="flex gap-3 mb-5 justify-center">
                {otp.map((d, i) => (
                  <input
                    key={i}
                    ref={otpRefs[i]}
                    type="tel"
                    maxLength={1}
                    value={d}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    className="w-14 h-14 text-center text-2xl font-black border-2 border-gray-200 focus:border-orange-400 rounded-xl outline-none transition-colors bg-gray-50 focus:bg-white"
                  />
                ))}
              </div>

              {verifying ? (
                <div className="flex items-center justify-center gap-2 py-3 text-green-600 font-bold text-sm">
                  <span className="w-5 h-5 border-2 border-green-200 border-t-green-600 rounded-full animate-spin" />
                  Verifying…
                </div>
              ) : (
                <button
                  onClick={() => verifyOtp(otp.join(""))}
                  disabled={otp.some(d => !d)}
                  className="w-full bg-green-700 disabled:bg-gray-200 disabled:text-gray-400 hover:bg-green-800 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                >
                  <CheckCircle2 size={16} /> Verify & Continue
                </button>
              )}

              <div className="text-center mt-4">
                {timer > 0 ? (
                  <p className="text-xs text-gray-400">Resend OTP in <strong>{timer}s</strong></p>
                ) : (
                  <button onClick={sendOtp} className="text-xs text-orange-500 font-semibold hover:underline">
                    Resend OTP
                  </button>
                )}
              </div>

              <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-3 text-center">
                <p className="text-[11px] text-blue-600 font-semibold">Demo: any 4-digit OTP works ✓</p>
              </div>
            </>
          )}

          {/* STEP: NAME (new user) */}
          {step === "name" && (
            <>
              <div className="text-3xl mb-3">👋</div>
              <h2 className="text-xl font-black text-gray-900 mb-1">Welcome to Sammart!</h2>
              <p className="text-sm text-gray-400 mb-6">Tell us your name to personalize your experience</p>

              <div className="mb-4">
                <label className="text-xs font-bold text-gray-500 block mb-2">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && finishSignup()}
                  placeholder="e.g. Priya Patel"
                  autoFocus
                  className="w-full px-4 py-3 border-2 border-gray-200 focus:border-orange-400 rounded-xl outline-none text-sm transition-colors"
                />
              </div>

              <button
                onClick={finishSignup}
                disabled={!name.trim()}
                className="w-full bg-orange-500 disabled:bg-gray-200 disabled:text-gray-400 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <Gift size={16} /> Claim ₹50 Cashback & Start Shopping
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
