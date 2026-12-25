
"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "@/custom_components/ProductCard"
import api from "@/lib/axios"
import type { Product } from "@/types/product"

export default function Home() {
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

    const totalProducts = products.length

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    )

    const featuredProducts = products.slice(0, 3)

    return (
        <main className="container">
            <section className="page-heading">
                <h1>Welcome to ProductHub</h1>

                <p>
                    A simple and efficient platform for managing and exploring
                    your product inventory.
                </p>
            </section>

            {loading && <p>Loading dashboard...</p>}

            {!loading && error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && (
                <>
                    <section className="stats-grid">
                        <div className="stat-card">
                            <h2>{totalProducts}</h2>
                            <p>Total Products</p>
                        </div>

                        <div className="stat-card">
                            <h2>{activeProducts}</h2>
                            <p>Active Products</p>
                        </div>

                        <div className="stat-card">
                            <h2>{totalStock}</h2>
                            <p>Total Stock</p>
                        </div>
                    </section>

                    <section>
                        <div className="page-heading">
                            <h1>Featured Products</h1>

                            <p>
                                Explore some of the latest products in our inventory.
                            </p>
                        </div>

                        {featuredProducts.length === 0 ? (
                            <p>No products available yet.</p>
                        ) : (
                            <div className="product-grid">
                                {featuredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                </>
            )}
        </main>
    )
}
