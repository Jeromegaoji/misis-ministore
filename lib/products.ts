import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  // FOR HER - Jewellery
  {
    id: "butterfly-earrings",
    name: "Butterfly Earrings",
    gender: "women",
    subcategory: "Jewellery",
    price: 1000,
    priceLabel: "₦1,000",
    image: "butterfly_earrings.jpeg",
  },
  {
    id: "stud-earring-sets",
    name: "Stud Earring Sets",
    gender: "women",
    subcategory: "Jewellery",
    price: 1000,
    priceLabel: "₦1,000",
    image: "stud_earrings.jpeg",
  },
  {
    id: "charm-necklaces",
    name: "Charm Necklaces",
    gender: "women",
    subcategory: "Jewellery",
    price: 3000,
    priceLabel: "₦3,000",
    image: "charm_necklaces.jpeg",
  },
  {
    id: "bow-necklaces",
    name: "Bow Necklaces",
    gender: "women",
    subcategory: "Jewellery",
    price: 3000,
    priceLabel: "₦3,000",
    image: "bow_necklace.jpeg",
  },
  {
    id: "crystal-rings",
    name: "Crystal Rings",
    gender: "women",
    subcategory: "Jewellery",
    price: 2000,
    priceLabel: "₦2,000",
    image: "crystal_rings.jpeg",
  },
  {
    id: "bead-bracelets-3",
    name: "Bead Bracelets (Set of 3)",
    gender: "women",
    subcategory: "Jewellery",
    price: 3000,
    priceLabel: "Set of 3 — ₦3,000",
    image: "bead_bracelet.jpeg",
  },
  {
    id: "bead-bracelets-4",
    name: "Bead Bracelets (Set of 4)",
    gender: "women",
    subcategory: "Jewellery",
    price: 4000,
    priceLabel: "Set of 4 — ₦4,000",
    image: "bead_bracelet.jpeg",
  },
  // FOR HER - Hair Accessories
  {
    id: "headbands",
    name: "Headbands",
    gender: "women",
    subcategory: "Hair Accessories",
    price: 1500,
    priceLabel: "₦1,500",
    image: "headband.jpeg",
  },
  {
    id: "fluffy-scrunchies",
    name: "Fluffy Scrunchies",
    gender: "women",
    subcategory: "Hair Accessories",
    price: 1000,
    priceLabel: "₦1,000",
    image: "fluffy_scrunchies.jpeg",
  },
  {
    id: "satin-scrunchies",
    name: "Satin Scrunchies",
    gender: "women",
    subcategory: "Hair Accessories",
    price: 1000,
    priceLabel: "₦1,000",
    image: "satin_scrunchies.jpeg",
  },
  // FOR HER - Beauty
  {
    id: "lip-gloss",
    name: "Lip Gloss",
    gender: "women",
    subcategory: "Beauty",
    price: 1000,
    priceLabel: "₦1,000",
    image: "lipgloss.jpeg",
  },
  // FOR HER - Self-Care
  {
    id: "sleep-masks",
    name: "Fluffy Sleep Masks",
    gender: "women",
    subcategory: "Self-Care",
    price: 2000,
    priceLabel: "₦2,000",
    image: "sleep_mask.jpeg",
  },
  // FOR HIM
  {
    id: "leather-bracelets",
    name: "Leather Bracelets",
    gender: "men",
    subcategory: "Men's Jewellery",
    price: 2000,
    priceLabel: "₦2,000",
    image: "mens_bracelets.jpeg",
  },
  {
    id: "statement-rings",
    name: "Statement Rings",
    gender: "men",
    subcategory: "Men's Jewellery",
    price: 2000,
    priceLabel: "₦2,000",
    image: "mens_rings.jpeg",
  },
  {
    id: "chain-necklaces",
    name: "Chain Necklaces",
    gender: "men",
    subcategory: "Men's Jewellery",
    price: 3000,
    priceLabel: "₦3,000",
    image: "neck_chains.jpeg",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByGender(gender: "women" | "men"): Product[] {
  return PRODUCTS.filter((p) => p.gender === gender);
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}
