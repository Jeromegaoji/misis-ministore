"use client";

import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Marquee } from "@/components/Marquee";
import { ProductGrid } from "@/components/ProductGrid";
import { WhyUs } from "@/components/WhyUs";
import { OrderBasket } from "@/components/OrderBasket";
import { OrderForm } from "@/components/OrderForm";
import { PRODUCTS } from "@/lib/products";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen bg-gradient-to-b from-[#fce8f0] via-[#f5edf7] to-[#fffbfd] overflow-hidden flex flex-col items-center justify-center pt-20 pb-20 px-[5vw] text-center">
        <AnimatedBackground />

        <motion.div
          className="relative z-10 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Eyebrow */}
          <motion.p
            className="text-xs font-medium uppercase tracking-[0.22em] text-[#c4607f] mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            ✦ Curated accessories for everyone who wants to shine ✦
          </motion.p>

          {/* Hero Title */}
          <motion.h1
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-[#3a2535] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Little things that make
            <br />
            you feel <em className="italic text-[#c4607f]">beautiful</em>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg font-light text-[#8a6070] mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Jewellery, hair accessories, beauty picks and more — for her and for
            him. Delivered to your door with love.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <a
              href="#products"
              className="px-8 py-3 bg-[#c4607f] text-white rounded-full font-medium uppercase tracking-[0.14em] text-sm shadow-lg hover:bg-[#b84e6d] transition-all transform hover:-translate-y-1"
            >
              Shop Now
            </a>
            <a
              href="#order"
              className="px-8 py-3 border-2 border-[#e8a0b8] text-[#c4607f] rounded-full font-medium uppercase tracking-[0.14em] text-sm hover:bg-[#f9e4ec] transition-all transform hover:-translate-y-1"
            >
              Place an Order
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== MARQUEE ===== */}
      <Marquee />

      {/* ===== PRODUCTS ===== */}
      <section id="products" className="bg-[#fffbfd] py-20 px-[5vw]">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e8a0b8] mb-2">
              Our Collection
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#3a2535] mb-3">
              Shop the Cuties
            </h2>
            <p className="text-[#8a6070] max-w-lg">
              Everything you need to complete your look — or make the perfect
              gift for someone special.
            </p>
          </motion.div>

          {/* Products Grid */}
          <ProductGrid products={PRODUCTS} />
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section
        id="why"
        className="bg-gradient-to-br from-[#fce8f2] to-[#f5edf7] py-20 px-[5vw]"
      >
        <div className="max-w-7xl mx-auto">
          <WhyUs />
        </div>
      </section>

      {/* ===== ORDER ===== */}
      <section id="order" className="bg-[#fffbfd] py-20 px-[5vw]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column */}
            <motion.div
              className="lg:pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e8a0b8] mb-2">
                Get Your Cuties
              </p>
              <h2 className="font-serif text-4xl font-medium text-[#3a2535] mb-4">
                Ready to treat yourself?
              </h2>
              <p className="text-[#8a6070] mb-6 leading-relaxed">
                Fill the form and we&apos;ll get back to you within 24 hours
                with your total and delivery details.
              </p>

              {/* Perks */}
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[#8a6070]">
                  <span className="text-sm font-medium text-[#c4607f]">✦</span>
                  <span className="text-sm">
                    Quick response — usually within a few hours
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[#8a6070]">
                  <span className="text-sm font-medium">📍</span>
                  <span className="text-sm">We deliver across Nigeria</span>
                </li>
                <li className="flex items-start gap-3 text-[#8a6070]">
                  <span className="text-sm font-medium">🎁</span>
                  <span className="text-sm">
                    Gift wrapping available on request
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[#8a6070]">
                  <span className="text-sm font-medium">💳</span>
                  <span className="text-sm">
                    Pay on delivery or bank transfer
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <OrderBasket />
              <OrderForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
