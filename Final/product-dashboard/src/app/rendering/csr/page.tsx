
"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import api from "@/lib/axios"
import RenderInfo from "@/custom_components/RenderInfo"
import type { Product } from "@/types/product"

export default function CSRPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [loadedAt, setLoadedAt] = useState("")

    useEffect(() => {
        async function loadProducts() {
            try {
                setLoading(true)
                setError("")

                const response = await api.get<Product[]>("/products")

                setProducts(response.data)
                setLoadedAt(new Date().toLocaleString())
            } catch (error) {
                console.error("CSR product loading failed:", error)

                if (axios.isAxiosError(error)) {
                    const message = error.response?.data?.message

                    setError(
                        Array.isArray(message)
                            ? message.join(", ")
                            : message || "Failed to load products."
                    )
                } else {
                    setError("Something went wrong while loading products.")
                }
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    return (
        <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
            <h1 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white">
                Client-Side Rendering (CSR)
            </h1>

            <p className="mb-8 text-gray-600 dark:text-gray-300">
                Products are requested from the browser after the page loads.
            </p>

            <RenderInfo
                renderingType="CSR - Client Side Rendering"
                renderedAt={loadedAt || "Waiting for browser request..."}
            />

            {loading && (
                <p className="text-gray-600 dark:text-gray-300">
                    Loading products from the browser...
                </p>
            )}

            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
                >
                    {error}
                </div>
            )}

            {!loading && !error && (
                <section className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                        Products ({products.length})
                    </h2>

                    {products.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400">
                            No products available.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {products.map(product => (
                                <div
                                    key={product.id}
                                    className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                                >
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        {product.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                                        Category: {product.category}
                                    </p>

                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        Price: ৳{Number(product.price).toLocaleString("en-BD")}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </main>
    )
}
