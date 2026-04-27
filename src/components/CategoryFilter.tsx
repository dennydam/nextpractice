"use client";

import { useState, useMemo } from "react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";

interface CategoryFilterProps {
  products: Product[];
  categories: string[];
}

export default function CategoryFilter({ products, categories }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");

  const filtered = useMemo(() => {
    if (selectedCategory === "全部") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {["全部", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-zinc-900 text-white"
                : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="text-xs text-zinc-400 mb-5">{filtered.length} 件商品</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
