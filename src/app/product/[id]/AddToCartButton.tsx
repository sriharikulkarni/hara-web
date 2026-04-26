"use client";

import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: { id: string; name: string; price: number; image: string; description?: string } }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Reset after 2s
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors flex justify-center items-center gap-2 ${
        added 
        ? "bg-green-500 hover:bg-green-600 text-white" 
        : "bg-indigo-600 hover:bg-indigo-700 text-white"
      }`}
    >
      <ShoppingCart className="w-5 h-5" />
      {added ? "Added to Cart!" : "Add to Cart"}
    </button>
  );
}
