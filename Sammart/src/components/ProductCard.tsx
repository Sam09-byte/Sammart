import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useNotifyMe } from "@/context/NotifyMeContext";
import type { Product } from "@/context/CartContext";
import { Plus, Minus, Bell, BellRing } from "lucide-react";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { cart, addToCart, removeFromCart } = useCart();
  const { openNotifyMe, isSubscribed } = useNotifyMe();
  const [imgError, setImgError] = useState(false);
  const qty = cart[product.id] || 0;
  const disc = Math.round((1 - product.price / product.mrp) * 100);
  const save = product.mrp - product.price;
  const notified = isSubscribed(product.id);

  return (
    <div
      data-testid={`card-product-${product.id}`}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col"
    >
      <div className="relative">
        {disc > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-green-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {disc}% OFF
          </span>
        )}
        {!product.stock && (
          <span className="absolute inset-0 z-10 bg-white/70 flex items-center justify-center">
            <span className="bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full">Out of Stock</span>
          </span>
        )}
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-36 object-cover bg-gray-50"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-6xl select-none">
            {product.emoji}
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{product.brand}</p>
        <p className="text-sm font-semibold text-gray-800 mt-0.5 leading-tight">{product.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{product.weight}</p>

        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-base font-black text-gray-900">₹{product.price}</span>
          {product.mrp > product.price && (
            <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>
          )}
        </div>
        {save > 0 && (
          <p className="text-[11px] font-bold text-green-700">Save ₹{save}</p>
        )}

        <div className="mt-auto pt-2">
          {!product.stock ? (
            <button
              onClick={() => openNotifyMe(product.id)}
              className={`w-full flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                notified
                  ? "bg-orange-50 border border-orange-300 text-orange-600"
                  : "border border-gray-200 text-gray-500 hover:border-orange-400 hover:text-orange-600 hover:bg-orange-50"
              }`}
            >
              {notified ? (
                <><BellRing size={13} className="fill-orange-400 text-orange-400" /> Notified ✓</>
              ) : (
                <><Bell size={13} /> Notify Me</>
              )}
            </button>
          ) : qty === 0 ? (
            <button
              data-testid={`btn-add-${product.id}`}
              onClick={() => addToCart(product)}
              className="w-full flex items-center justify-center gap-1 border-2 border-green-700 text-green-700 rounded-lg py-1.5 text-sm font-bold hover:bg-green-700 hover:text-white transition-colors"
            >
              <Plus size={14} /> Add
            </button>
          ) : (
            <div className="flex items-center justify-between bg-green-700 rounded-lg overflow-hidden">
              <button
                data-testid={`btn-remove-${product.id}`}
                onClick={() => removeFromCart(product.id)}
                className="text-white px-3 py-1.5 hover:bg-green-800 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="text-white font-bold text-sm">{qty}</span>
              <button
                data-testid={`btn-add-more-${product.id}`}
                onClick={() => addToCart(product)}
                className="text-white px-3 py-1.5 hover:bg-green-800 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
