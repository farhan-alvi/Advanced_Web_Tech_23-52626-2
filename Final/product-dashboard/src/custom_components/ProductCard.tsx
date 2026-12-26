
import Link from "next/link"
import type { Product } from "@/types/product"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div
            className={`rounded-xl border border-[#e4e8e1] bg-white p-[18px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                product.isActive ? "" : "opacity-65"
            }`}
        >
            <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-[#3f6212]">
                    {product.category}
                </span>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                    }`}
                >
                    {product.isActive ? "Active" : "Inactive"}
                </span>
            </div>

            <h2 className="mt-4 text-lg font-bold text-gray-900">
                {product.name}
            </h2>

            <p className="mt-2 min-h-[45px] text-sm leading-6 text-gray-500">
                {product.description || "No description"}
            </p>

            <div className="my-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#3f6212]">
                    ৳{Number(product.price).toLocaleString("en-BD", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </h3>

                <span className="text-sm text-gray-500">
                    Stock: {product.stock}
                </span>
            </div>

            {product.stock < 10 && (
                <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                    Low Stock
                </span>
            )}

            <Link
                href={`/products/${product.id}`}
                className="mt-5 inline-flex font-semibold !text-[#3f6212] transition-colors hover:!text-[#365314] hover:underline"
            >
                View details →
            </Link>
        </div>
    )
}
