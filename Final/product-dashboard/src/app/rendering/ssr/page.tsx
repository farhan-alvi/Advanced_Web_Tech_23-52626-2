
import axios from "axios"
import { Suspense } from "react"
import { connection } from "next/server"
import api from "@/lib/axios"
import RenderInfo from "@/custom_components/RenderInfo"
import type { Product } from "@/types/product"

async function SSRProducts() {
    await connection()

    let products: Product[] = []
    let error = ""

    try {
        const response = await api.get<Product[]>("/products")
        products = response.data
    } catch (err) {
        console.error("SSR product loading failed:", err)

        if (axios.isAxiosError(err)) {
            const message = err.response?.data?.message
            error = Array.isArray(message)
                ? message.join(", ")
                : message || "Failed to load products."
        } else {
            error = "Something went wrong while loading products."
        }
    }

    return (
        <>
            <RenderInfo
                renderingType="SSR - Server Side Rendering"
                renderedAt={new Date().toLocaleString()}
            />

            {error && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                    {error}
                </div>
            )}

            {!error && (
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
                                <div key={product.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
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
        </>
    )
}

export default function SSRPage() {
    return (
        <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
            <h1 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white">
                Server-Side Rendering (SSR)
            </h1>

            <p className="mb-8 text-gray-600 dark:text-gray-300">
                Products are requested and rendered on the server for each page request.
            </p>

            <Suspense fallback={<p className="text-gray-600 dark:text-gray-300">Loading products on the server...</p>}>
                <SSRProducts />
            </Suspense>
        </main>
    )
}
