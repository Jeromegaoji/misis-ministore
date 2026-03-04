"use client";

import Image from "next/image";
import { Product } from "@/types";
import { useBasketStore } from "@/lib/store";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useBasketStore((state) => state.addItem);

  const handleOrderClick = () => {
    addItem(product);
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  const isMens = product.gender === "men";

  return (
    <motion.div
      className="bg-white border border-[#d8d8e0] rounded-[18px] overflow-hidden hover:shadow-lg transition-shadow"
      whileHover={{ translateY: -6 }}
      transition={{ duration: 0.3 }}
    >
      {/* Product Image */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#f5f0f4]">
        <motion.div
          className="relative w-full h-full"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={`/images/${product.image}`}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 240px"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Gender Badge */}
        {product.gender === "women" ? (
          <span className="inline-block text-xs font-medium rounded-full px-3 py-1 mb-2 bg-[#f9e4ec] text-[#c4607f]">
            For Her
          </span>
        ) : (
          <span className="inline-block text-xs font-medium rounded-full px-3 py-1 mb-2 bg-[#eaeaf0] text-[#555]">
            For Him
          </span>
        )}

        {/* Category */}
        <p
          className={`text-xs font-medium uppercase tracking-[0.16em] mb-1 ${
            isMens ? "text-[#8a6070]" : "text-[#e8a0b8]"
          }`}
        >
          {product.subcategory}
        </p>

        {/* Name */}
        <h3 className="font-serif text-lg font-medium text-[#3a2535] mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-sm font-medium text-[#c4607f] mb-3">
          {product.priceLabel}
        </p>

        {/* Button */}
        <button
          onClick={handleOrderClick}
          className={`w-full py-2 px-3 text-xs font-medium uppercase tracking-[0.1em] rounded-full border transition-all cursor-pointer ${
            product.gender === "women"
              ? "bg-[#f9e4ec] border-[#e8a0b8] text-[#c4607f] hover:bg-[#c4607f] hover:text-white hover:border-[#c4607f]"
              : "bg-[#eaeaf0] border-[#c0c0cc] text-[#3a2535] hover:bg-[#3a2535] hover:text-white hover:border-[#3a2535]"
          }`}
        >
          Order Now
        </button>
      </div>
    </motion.div>
  );
}