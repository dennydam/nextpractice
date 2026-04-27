"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={added}
      className={`w-full sm:w-auto px-10 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
        added
          ? "bg-zinc-100 text-zinc-500 cursor-default"
          : "bg-zinc-900 hover:bg-zinc-700 text-white active:scale-95"
      }`}
    >
      {added ? "已加入購物車" : "加入購物車"}
    </button>
  );
}
