"use client";

import Link from "next/link";
import { useState } from "react";
import { useBasketStore } from "@/lib/store";
import { Menu, ShoppingBag, X } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useBasketStore((state) => state.items);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleBasketClick = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/88 backdrop-blur-[12px] border-b border-[#d8d8e0] h-[62px] flex items-center justify-between px-[5vw]">
      {/* Logo */}
      <Link
        href="/"
        className="font-serif text-xl font-medium tracking-wide text-[#3a2535]"
      >
        Misi&apos;s <span className="text-[#c4607f]">MiniStore</span>
      </Link>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex gap-8 list-none m-0 p-0">
        <li>
          <Link
            href="#products"
            className="text-xs font-medium uppercase tracking-[0.12em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
          >
            Shop
          </Link>
        </li>
        <li>
          <Link
            href="#why"
            className="text-xs font-medium uppercase tracking-[0.12em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="#order"
            className="text-xs font-medium uppercase tracking-[0.12em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
          >
            Order
          </Link>
        </li>
        <li>
          <Link
            href="#contact"
            className="text-xs font-medium uppercase tracking-[0.12em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Right side - Basket and Mobile Menu */}
      <div className="flex items-center gap-4">
        {itemCount > 0 && (
          <button
            onClick={handleBasketClick}
            className="relative p-2 hover:text-[#c4607f] transition-colors cursor-pointer"
            aria-label="View basket"
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 bg-[#c4607f] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#3a2535] hover:text-[#c4607f] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <div className="absolute top-[62px] left-0 right-0 bg-white border-b border-[#d8d8e0] p-4 md:hidden">
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            <li>
              <Link
                href="#products"
                className="text-sm font-medium uppercase tracking-[0.1em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="#why"
                className="text-sm font-medium uppercase tracking-[0.1em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="#order"
                className="text-sm font-medium uppercase tracking-[0.1em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Order
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="text-sm font-medium uppercase tracking-[0.1em] text-[#8a6070] hover:text-[#c4607f] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
