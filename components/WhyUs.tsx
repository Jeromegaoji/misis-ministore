import { motion } from "framer-motion";

const cards = [
  {
    emoji: "🎀",
    title: "Carefully Curated",
    description:
      "Every item is handpicked to make sure it's cute, high-quality and worth every naira.",
  },
  {
    emoji: "💝",
    title: "Great Prices",
    description:
      "Look good without breaking the bank. We keep our prices fair and honest, always.",
  },
  {
    emoji: "📦",
    title: "Fast Delivery",
    description:
      "We package your order with care and dispatch quickly so you're not waiting forever.",
  },
  {
    emoji: "💬",
    title: "Real Support",
    description:
      "Have a question? We respond to every message. You're not talking to a robot here.",
  },
];

export function WhyUs() {
  return (
    <div>
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e8a0b8] mb-2">
          Why Shop With Us
        </p>
        <h2 className="font-serif text-4xl font-medium text-[#3a2535] mb-2">
          Cute, Affordable & Trusted
        </h2>
        <p className="text-[#8a6070] max-w-[500px] mx-auto">
          We&apos;re a small Nigerian business that genuinely cares about making
          you feel good.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-4">{card.emoji}</div>
            <h3 className="font-serif text-xl font-medium text-[#3a2535] mb-2">
              {card.title}
            </h3>
            <p className="text-sm text-[#8a6070] leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
