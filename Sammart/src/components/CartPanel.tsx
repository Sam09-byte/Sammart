import { X, ShoppingBag, Zap, Minus, Plus, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";
import { useCart, FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CartPanel({ open, onClose }: Props) {
  const { cart, addToCart, removeFromCart, city } = useCart();
  const [, setLocation] = useLocation();

  const items = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id))!, qty }))
    .filter(i => i.product);

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const savings  = items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.qty, 0);
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total    = subtotal + delivery;
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  function goCheckout() {
    onClose();
    setLocation("/checkout");
  }

  return (
    <>
      <div
        data-testid="cart-overlay"
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      <div
        data-testid="cart-panel"
        className={`fixed right-0 top-0 bottom-0 w-[380px] max-w-[95vw] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-orange-500" />
            <h2 className="text-lg font-black text-gray-900">My Cart</h2>
            {items.length > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </div>
          <button
            data-testid="btn-close-cart"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Delivery bar */}
        <div className="flex items-center gap-2 px-5 py-2.5 bg-green-50 border-b border-green-200 text-green-800 text-xs font-semibold">
          <Zap size={14} className="fill-green-600 text-green-600" />
          Delivery in <strong>10 minutes</strong> to {city}
        </div>

        {/* Free delivery progress */}
        {items.length > 0 && remaining > 0 && (
          <div className="px-5 py-3 bg-orange-50 border-b border-orange-100">
            <div className="flex items-center justify-between text-xs font-semibold text-orange-700 mb-1.5">
              <span>Add ₹{remaining} more for <strong>FREE delivery</strong></span>
              <span className="text-orange-500">₹{DELIVERY_FEE} saved</span>
            </div>
            <div className="h-1.5 bg-orange-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}
        {items.length > 0 && remaining <= 0 && (
          <div className="px-5 py-2.5 bg-green-50 border-b border-green-100 text-xs font-bold text-green-700 flex items-center gap-1.5">
            🎉 You've unlocked <strong>FREE delivery!</strong>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="text-7xl">🛒</div>
              <p className="font-bold text-gray-700 text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-sm">Add items to get started!</p>
              <button
                onClick={onClose}
                className="mt-2 bg-orange-500 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  data-testid={`cart-item-${product.id}`}
                  className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-800 leading-tight">{product.name}</p>
                    <p className="text-[11px] text-gray-400">{product.weight}</p>
                    <p className="text-sm font-black text-gray-900 mt-0.5">₹{product.price * qty}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      data-testid={`cart-remove-${product.id}`}
                      onClick={() => removeFromCart(product.id)}
                      className="w-7 h-7 bg-green-700 text-white rounded-lg flex items-center justify-center hover:bg-green-800 transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-5 text-center font-bold text-sm">{qty}</span>
                    <button
                      data-testid={`cart-add-${product.id}`}
                      onClick={() => addToCart(product)}
                      className="w-7 h-7 bg-green-700 text-white rounded-lg flex items-center justify-center hover:bg-green-800 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t bg-gray-50">
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Delivery Fee</span>
                <span className={delivery === 0 ? "text-green-700 font-bold" : ""}>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-sm text-green-700 font-semibold">
                  <span>Total Savings</span><span>-₹{savings}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-base text-gray-900 pt-2 border-t border-dashed border-gray-200">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>
            <button
              data-testid="btn-checkout"
              onClick={goCheckout}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors shadow-lg shadow-green-700/20"
            >
              Proceed to Checkout · ₹{total}
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
