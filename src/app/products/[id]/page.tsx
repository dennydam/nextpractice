import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById, getAllProducts } from "@/lib/products";
import { ProductParamsSchema } from "@/lib/schemas";
import AddToCartButton from "@/components/AddToCartButton";
import { StarIcon, ShieldCheckIcon, TruckIcon } from "@heroicons/react/24/solid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const raw = await params;
  const parsed = ProductParamsSchema.safeParse(raw);
  if (!parsed.success) return { title: "找不到商品" };

  const product = await getProductById(parsed.data.id);
  if (!product) {
    return { title: "找不到商品" };
  }

  return {
    title: product.name,
    description: product.description.slice(0, 120),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 120),
      images: [{ url: product.image, width: 800, height: 600, alt: product.name }],
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ id: p.id.toString() }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const raw = await params;

  // safeParse：id 非正整數（"abc"、"-1"、"1.5"）直接 404，不進 DB
  const parsed = ProductParamsSchema.safeParse(raw);
  if (!parsed.success) notFound();

  const product = await getProductById(parsed.data.id);
  if (!product) notFound();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* 麵包屑 */}
      <nav className="flex items-center gap-2 text-sm text-zinc-400 mb-8">
        <Link href="/" className="hover:text-zinc-700 transition-colors">首頁</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-zinc-700 transition-colors">商品</Link>
        <span>/</span>
        <span className="text-zinc-700">{product.category}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* 圖片 */}
        <div className="relative h-80 lg:h-[480px] rounded-xl overflow-hidden bg-zinc-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {discount && (
            <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* 商品資訊 */}
        <div className="flex flex-col">
          <span className="text-xs text-zinc-400 mb-2">{product.category}</span>
          <h1 className="text-2xl font-bold text-zinc-900 mb-4 leading-snug">
            {product.name}
          </h1>

          {/* 評分 */}
          <div className="flex items-center gap-2 mb-5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-amber-400" : "text-zinc-200"}`}
                />
              ))}
            </div>
            <span className="text-sm text-zinc-600">{product.rating}</span>
            <span className="text-sm text-zinc-400">· {product.reviewCount.toLocaleString()} 則評價</span>
          </div>

          {/* 價格 */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-2xl font-bold text-zinc-900">
              NT${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-zinc-400 line-through">
                NT${product.originalPrice.toLocaleString()}
              </span>
            )}
            {discount && (
              <span className="text-sm text-orange-500 font-medium">
                省 NT${(product.originalPrice! - product.price).toLocaleString()}
              </span>
            )}
          </div>

          {/* 標籤 */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 庫存 */}
          <p className="text-sm mb-6">
            {product.stock > 10 ? (
              <span className="text-zinc-500">有貨</span>
            ) : (
              <span className="text-orange-500 font-medium">剩 {product.stock} 件</span>
            )}
          </p>

          <AddToCartButton product={product} />

          {/* 商品說明 */}
          <div className="mt-8 pt-6 border-t border-zinc-100">
            <h2 className="text-sm font-semibold text-zinc-900 mb-2">商品說明</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{product.description}</p>
          </div>

          {/* 服務 */}
          <div className="mt-5 flex gap-5">
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <TruckIcon className="w-4 h-4" />
              免費配送
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <ShieldCheckIcon className="w-4 h-4" />
              一年保固
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Link
          href="/products"
          className="text-sm text-zinc-500 hover:text-zinc-800 transition-colors"
        >
          ← 返回商品列表
        </Link>
      </div>
    </main>
  );
}
