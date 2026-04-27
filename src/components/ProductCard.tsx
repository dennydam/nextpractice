"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";
import { StarIcon } from "@heroicons/react/24/solid";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = useCallback(() => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [addItem, product]);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col hover:border-zinc-300 transition-colors">
      <Link href={`/products/${product.id}`} className="relative block overflow-hidden">
        <div className="relative h-48 bg-zinc-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
        {discount && (
          <span className="absolute top-2.5 left-2.5 bg-orange-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
            -{discount}%
          </span>
        )}
        {product.stock <= 5 && (
          <span className="absolute top-2.5 right-2.5 bg-zinc-800 text-white text-xs px-2 py-0.5 rounded">
            剩 {product.stock} 件
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-zinc-400 mb-1">{product.category}</span>

        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-zinc-900 line-clamp-2 mb-2 hover:text-orange-500 transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-3">
          <StarIcon className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-xs text-zinc-600">{product.rating}</span>
          <span className="text-xs text-zinc-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-auto mb-3">
          <span className="text-base font-bold text-zinc-900">
            NT${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-zinc-400 line-through">
              NT${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={added}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
            added
              ? "bg-zinc-100 text-zinc-500 cursor-default"
              : "bg-zinc-900 hover:bg-zinc-700 text-white active:scale-95"
          }`}
        >
          {added ? "已加入" : "加入購物車"}
        </button>
      </div>
    </div>
  );
}
