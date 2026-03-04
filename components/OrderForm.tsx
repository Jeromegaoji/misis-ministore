"use client";

import { useState } from "react";
import { useBasketStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/products";
import { OrderFormData } from "@/types";
import { motion } from "framer-motion";

export function OrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
    productSelect: "",
  });

  const basketItems = useBasketStore((state) => state.items);
  const clearBasket = useBasketStore((state) => state.clearBasket);

  const OWNER_WHATSAPP = process.env.NEXT_PUBLIC_STORE_OWNER_WHATSAPP;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Determine items to submit
    let itemsToSubmit = [...basketItems];

    // If basket is empty but product selected from dropdown
    if (itemsToSubmit.length === 0 && formData.productSelect) {
      const product = PRODUCTS.find((p) => p.id === formData.productSelect);
      if (product) {
        itemsToSubmit = [
          {
            productId: product.id,
            name: product.name,
            priceLabel: product.priceLabel,
            quantity: 1,
          },
        ];
      }
    }

    // Validate
    if (!formData.name || !formData.phone || !formData.address) {
      setError("Please fill in all required fields.");
      return;
    }

    if (itemsToSubmit.length === 0) {
      setError("Please select at least one product.");
      return;
    }

    const orderData: OrderFormData = {
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      notes: formData.notes,
      items: itemsToSubmit,
    };

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit order");
      }

      const data = await response.json();

      // Open WhatsApp with pre-filled order message
      if (data.whatsappURL) {
        window.open(data.whatsappURL, "_blank");
      }

      // Show success state
      setIsSuccess(true);
      setFormData({
        name: "",
        phone: "",
        address: "",
        notes: "",
        productSelect: "",
      });
      clearBasket();

      // Reset after 8 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 8000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        className="text-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-4xl mb-4">🎀</div>
        <h3 className="font-serif text-2xl font-medium text-[#c4607f] mb-2">
          Order received!
        </h3>
        <p className="text-[#8a6070] mb-4">
          Thank you so much! A WhatsApp message has been sent to us with your
          order details. We&apos;ll reach out to confirm your delivery shortly. 💕
        </p>
        <p className="text-xs text-[#8a6070]">
          WhatsApp didn&apos;t open?{" "}
          <a
            href={`https://wa.me/${OWNER_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#c4607f] font-medium"
          >
            Tap here to message us directly
          </a>
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="bg-[#f5f0f4] border border-[#d8d8e0] rounded-3xl p-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="font-serif text-2xl font-medium text-[#3a2535] mb-6">
        Send Your Order ✨
      </h3>

      {error && (
        <motion.div
          className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="font-medium mb-1">⚠️ {error}</p>
          <p className="text-xs mt-2 text-red-600">
            If this keeps happening, you can reach us directly:
          </p>
          <div className="flex gap-3 mt-2 flex-wrap">
            <a
              href={`https://wa.me/${OWNER_WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-medium underline text-red-700"
            >
              📱 WhatsApp us directly
            </a>
          </div>
        </motion.div>
      )}

      {/* Name & Phone Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div className="form-group">
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#8a6070] mb-2">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Amaka"
            className="w-full px-4 py-2 bg-white border border-[#d8d8e0] rounded-[12px] text-sm text-[#3a2535] focus:outline-none focus:border-[#e8a0b8] transition-colors"
            required
          />
        </div>
        <div className="form-group">
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#8a6070] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="08012345678"
            className="w-full px-4 py-2 bg-white border border-[#d8d8e0] rounded-[12px] text-sm text-[#3a2535] focus:outline-none focus:border-[#e8a0b8] transition-colors"
            required
          />
        </div>
      </div>

      {/* Product Select - Only show if basket is empty */}
      {basketItems.length === 0 && (
        <div className="form-group mb-4">
          <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#8a6070] mb-2">
            What would you like to order?
          </label>
          <select
            name="productSelect"
            value={formData.productSelect}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white border border-[#d8d8e0] rounded-[12px] text-sm text-[#3a2535] focus:outline-none focus:border-[#e8a0b8] transition-colors appearance-none cursor-pointer"
            required={basketItems.length === 0}
          >
            <option value="">Choose a product…</option>
            {PRODUCTS.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} — {product.priceLabel}
              </option>
            ))}
            <option value="multiple">Multiple items (describe below)</option>
          </select>
        </div>
      )}

      {/* Address */}
      <div className="form-group mb-4">
        <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#8a6070] mb-2">
          Delivery Address
        </label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Street, City, State"
          className="w-full px-4 py-2 bg-white border border-[#d8d8e0] rounded-[12px] text-sm text-[#3a2535] focus:outline-none focus:border-[#e8a0b8] transition-colors"
          required
        />
      </div>

      {/* Notes */}
      <div className="form-group mb-6">
        <label className="block text-xs font-medium uppercase tracking-[0.1em] text-[#8a6070] mb-2">
          Any extra details? (colour, quantity, etc.)
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="e.g. I want the purple scrunchie, 2 pieces please…"
          className="w-full px-4 py-2 bg-white border border-[#d8d8e0] rounded-[12px] text-sm text-[#3a2535] focus:outline-none focus:border-[#e8a0b8] transition-colors resize-none min-h-[90px]"
        />
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 bg-[#c4607f] text-white font-medium uppercase tracking-[0.14em] text-sm rounded-full shadow-lg hover:bg-[#b84e6d] disabled:opacity-50 transition-all"
        whileHover={{ translateY: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? "Sending..." : "Send My Order →"}
      </motion.button>
    </motion.form>
  );
}