"use client";

import { useBasketStore } from "@/lib/store";
import { Trash2, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";

export function OrderBasket() {
  const { items, removeItem, clearBasket, updateQuantity } = useBasketStore();

  if (items.length === 0) {
    return null;
  }

  return (
    <motion.div
      className="mb-6 p-4 bg-[#f5f0f4] border border-[#d8d8e0] rounded-lg"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-lg font-medium text-[#3a2535]">
          Your Items ({items.length})
        </h3>
        <button
          onClick={clearBasket}
          className="text-xs font-medium uppercase tracking-[0.1em] text-[#c4607f] hover:text-[#8a6070] transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center justify-between bg-white p-3 rounded-lg"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-[#3a2535]">{item.name}</p>
              <p className="text-xs text-[#8a6070]">{item.priceLabel}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateQuantity(item.productId, Math.max(1, item.quantity - 1))
                }
                className="p-1 hover:bg-[#f5f0f4] rounded transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={16} className="text-[#8a6070]" />
              </button>
              <span className="w-6 text-center text-sm font-medium text-[#3a2535]">
                {item.quantity}
              </span>
              <button
                onClick={() =>
                  updateQuantity(item.productId, item.quantity + 1)
                }
                className="p-1 hover:bg-[#f5f0f4] rounded transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={16} className="text-[#8a6070]" />
              </button>

              <button
                onClick={() => removeItem(item.productId)}
                className="ml-2 p-1 hover:bg-red-50 rounded transition-colors"
                aria-label="Remove item"
              >
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
