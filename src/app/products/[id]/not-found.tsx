import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <p className="text-6xl font-bold text-indigo-200 mb-4">404</p>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">找不到此商品</h2>
      <p className="text-gray-500 mb-8">該商品可能已下架或連結有誤</p>
      <Link
        href="/products"
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
      >
        返回商品列表
      </Link>
    </div>
  );
}
