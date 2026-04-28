import roasted from "@/assets/wcc-roasted.jpg";
import green from "@/assets/wcc-green.jpg";
import ground from "@/assets/wcc-ground.jpg";
import blend from "@/assets/wcc-blend.jpg";
import wholesale from "@/assets/wcc-wholesale.jpg";
import espresso from "@/assets/wcc-espresso.jpg";
import light from "@/assets/wcc-light.jpg";
import cup from "@/assets/wcc-cup.jpg";

export type Category =
  | "Roasted Beans"
  | "Green Beans"
  | "Ground Coffee"
  | "Premium Blends"
  | "Wholesale Packs"
  | "Single Origin";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: "New" | "Hot" | "Limited" | "Bestseller";
};

export const products: Product[] = [
  { id: "dark-roast-500", name: "Dark Roast — 500g", brand: "WCC Roastery", category: "Roasted Beans", price: 599, oldPrice: 749, image: roasted, tag: "Bestseller" },
  { id: "green-arabica", name: "Arabica Green Beans — 1kg", brand: "WCC Curing", category: "Green Beans", price: 749, image: green, tag: "New" },
  { id: "ground-medium", name: "Medium Ground — 250g", brand: "WCC Roastery", category: "Ground Coffee", price: 349, image: ground },
  { id: "house-blend", name: "House Signature Blend", brand: "WCC Reserve", category: "Premium Blends", price: 899, oldPrice: 1099, image: blend, tag: "Hot" },
  { id: "wholesale-5kg", name: "Wholesale Pack — 5kg", brand: "WCC Trade", category: "Wholesale Packs", price: 4499, image: wholesale, tag: "Limited" },
  { id: "espresso-roast", name: "Espresso Roast — 500g", brand: "WCC Roastery", category: "Roasted Beans", price: 649, image: espresso, tag: "Hot" },
  { id: "light-roast", name: "Light Roast — 500g", brand: "WCC Roastery", category: "Roasted Beans", price: 599, image: light },
  { id: "single-origin-coorg", name: "Single Origin · Coorg", brand: "WCC Origin", category: "Single Origin", price: 999, image: cup, tag: "New" },
];

export const categories: { name: Category | "All"; description: string; image?: string }[] = [
  { name: "All", description: "Browse the full range" },
  { name: "Roasted Beans", description: "Freshly roasted, sealed for aroma", image: roasted },
  { name: "Green Beans", description: "Cured & ready for roasting", image: green },
  { name: "Ground Coffee", description: "Pre-ground for your brew", image: ground },
  { name: "Premium Blends", description: "Signature house blends", image: blend },
  { name: "Wholesale Packs", description: "Bulk for cafes & retailers", image: wholesale },
  { name: "Single Origin", description: "Estate-sourced beans", image: cup },
];
