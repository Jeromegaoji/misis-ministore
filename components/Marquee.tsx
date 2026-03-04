export function Marquee() {
  const items = [
    "Earrings",
    "Necklaces",
    "Bracelets",
    "Rings",
    "Scrunchies",
    "Headbands",
    "Lip Gloss",
    "Sleep Masks",
    "Men's Jewellery",
    "Chain Necklaces",
  ];

  return (
    <div className="overflow-hidden border-t border-b border-[#d8d8e0] bg-[#f5f0f4]">
      <style>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        
        .marquee-track {
          animation: marquee 34s linear infinite;
        }
      `}</style>
      <div className="marquee-track flex gap-10 whitespace-nowrap py-3 px-0">
        {[...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-10 text-xs font-medium uppercase tracking-[0.18em] text-[#8a6070] flex-shrink-0"
          >
            <span className="text-[#e8a0b8]">✦</span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
