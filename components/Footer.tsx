import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#3a2535] text-white/65 py-14 px-[5vw]">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-xl font-medium text-white mb-2">
              Misi&apos;s <span className="text-[#e8a0b8]">MiniStore</span>
            </h2>
            <p className="text-sm leading-relaxed max-w-xs">
              Curated accessories that make everyday moments a little more
              beautiful. ✨
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-medium text-white mb-3">
              Get in Touch
            </h4>
            <p className="text-sm mb-2">
              📞{" "}
              <Link
                href="tel:09162767452"
                className="text-[#e8a0b8] hover:text-white transition-colors"
              >
                0916 276 7452
              </Link>
            </p>
            <p className="text-sm mb-2">
              📧{" "}
              <Link
                href="mailto:midenancy610@gmail.com"
                className="text-[#e8a0b8] hover:text-white transition-colors"
              >
                midenancy610@gmail.com
              </Link>
            </p>
            <p className="text-sm mb-2">📍 Nigeria — Nationwide Delivery</p>
            <p className="text-sm">📱 @misisministore</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; 2025 Misi&apos;s MiniStore. Made with 💕 in Nigeria.</p>
          <p className="text-white/35">All prices in Nigerian Naira (₦)</p>
        </div>
      </div>
    </footer>
  );
}
