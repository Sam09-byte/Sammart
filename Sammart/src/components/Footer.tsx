import { Zap, Instagram, Twitter, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-400 rounded-lg flex items-center justify-center">
                <Zap size={16} className="text-white fill-white" />
              </div>
              <span className="text-lg font-black text-white">
                Sam<span className="text-orange-500">mart</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              India's fastest grocery delivery — from our neighbourhood dark store to your doorstep in 10 minutes, every time.
            </p>
            <div className="flex gap-2">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <button key={i} className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {["About Us", "Blog", "Careers", "Press", "Investors"].map(l => (
                <li key={l}><a href="#" className="hover:text-orange-400 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Help</h4>
            <ul className="space-y-2.5 text-sm">
              {["FAQ", "Track Order", "Returns & Refunds", "Contact Us", "Partner with Us"].map(l => (
                <li key={l}><a href="#" className="hover:text-orange-400 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Download */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Download App</h4>
            <div className="space-y-2">
              <button className="w-full bg-black text-white rounded-xl px-4 py-2.5 flex items-center gap-3 hover:bg-gray-800 transition-colors text-left">
                <span className="text-2xl">🍎</span>
                <div>
                  <div className="text-[10px] opacity-60">Download on the</div>
                  <div className="text-sm font-bold">App Store</div>
                </div>
              </button>
              <button className="w-full bg-black text-white rounded-xl px-4 py-2.5 flex items-center gap-3 hover:bg-gray-800 transition-colors text-left">
                <span className="text-2xl">▶</span>
                <div>
                  <div className="text-[10px] opacity-60">Get it on</div>
                  <div className="text-sm font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <span>© 2026 Sammart Technologies Pvt. Ltd. · Made with ❤️ in India 🇮🇳</span>
          <div className="flex gap-2">
            {["Privacy Policy", "Terms", "Refunds"].map(l => (
              <a key={l} href="#" className="hover:text-orange-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
