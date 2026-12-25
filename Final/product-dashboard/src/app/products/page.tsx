
"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "@/custom_components/ProductCard"
import api from "@/lib/axios"
import type { Product } from "@/types/product"

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadProducts() {
            try {
                setLoading(true)
                setError("")

                const response = await api.get<Product[]>("/products")

                setProducts(response.data)
            } catch (error) {
                console.error("Failed to load products:", error)

                if (axios.isAxiosError(error)) {
                    const message = error.response?.data?.message

                    setError(
                        Array.isArray(message)
                            ? message.join(", ")
                            : message || "Failed to load products. Please try again."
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
        <main className="container">
            <section className="page-heading">
                <h1>Our Products</h1>

                <p>
                    Browse all products available in our inventory.
                </p>
            </section>

            {loading && (
                <p>Loading...</p>
            )}

            {!loading && error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {!loading && !error && products.length === 0 && (
                <p>No products yet</p>
            )}

            {!loading && !error && products.length > 0 && (
                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </main>
    )
}
