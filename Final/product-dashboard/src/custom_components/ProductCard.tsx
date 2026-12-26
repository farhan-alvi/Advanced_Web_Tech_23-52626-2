
import Link from "next/link"
import type { Product } from "@/types/product"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div
            className={`rounded-xl border border-[#e4e8e1] bg-white p-[18px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 ${
                product.isActive ? "" : "opacity-65"
            }`}
        >
            <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-[#3f6212] dark:bg-lime-950 dark:text-lime-300">
                    {product.category}
                </span>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.isActive
                            ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                    }`}
                >
                    {product.isActive ? "Active" : "Inactive"}
                </span>
            </div>

            <h2 className="mt-4 text-lg font-bold text-gray-900 dark:text-gray-100">
                {product.name}
            </h2>

            <p className="mt-2 min-h-[45px] text-sm leading-6 text-gray-500 dark:text-gray-400">
                {product.description || "No description"}
            </p>

            <div className="my-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#3f6212] dark:text-lime-400">
                    ৳{Number(product.price).toLocaleString("en-BD", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </h3>

                <span className="text-sm text-gray-500 dark:text-gray-400">
                    Stock: {product.stock}
                </span>
            </div>

            {product.stock < 10 && (
                <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">
                    Low Stock
                </span>
            )}

            <Link
                href={`/products/${product.id}`}
                className="mt-5 inline-flex font-semibold text-brand transition-colors hover:text-brand-dark hover:underline dark:text-lime-400 dark:hover:text-lime-300"
            >
                View details →
            </Link>
        </div>
    )
}
