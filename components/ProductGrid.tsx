"use client";

import { useState } from "react";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { motion } from "framer-motion";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const [filter, setFilter] = useState<"all" | "women" | "men">("all");

  const filtered =
    filter === "all" ? products : products.filter((p) => p.gender === filter);

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap mb-10">
        {(["all", "women", "men"] as const).map((category) => (
          <motion.button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 rounded-full border text-xs font-medium uppercase tracking-[0.1em] transition-all ${
              filter === category
                ? "bg-[#c4607f] border-[#c4607f] text-white shadow-lg"
                : "border-[#d8d8e0] bg-transparent text-[#8a6070] hover:border-[#e8a0b8] hover:text-[#c4607f]"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category === "all" && "✦ All Items"}
            {category === "women" && "🎀 For Her"}
            {category === "men" && "🖤 For Him"}
          </motion.button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            viewport={{ once: true }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
