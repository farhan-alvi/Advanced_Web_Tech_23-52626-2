"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import ProductCard from "@/custom_components/ProductCard"
import api from "@/lib/axios"
import type { Product } from "@/types/product"

export default function CategoryPage() {
    const params = useParams<{ category: string }>()
    const category = decodeURIComponent(params.category)

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadCategoryProducts() {
            try {
                setLoading(true)
                setError("")

                const response = await api.get<Product[]>(
                    `/products/category/${encodeURIComponent(category)}`
                )

                setProducts(response.data)
            } catch (error) {
                console.error("Failed to load category products:", error)

                if (axios.isAxiosError(error)) {
                    const message = error.response?.data?.message

                    setError(
                        Array.isArray(message)
                            ? message.join(", ")
                            : message || "Failed to load category products."
                    )
                } else {
                    setError("Something went wrong.")
                }
            } finally {
                setLoading(false)
            }
        }

        loadCategoryProducts()
    }, [category])

    return (
        <main className="container">
            <div className="page-heading">
                <h1>{category} Products</h1>
                <p>Products available in the {category} category.</p>
            </div>

            <Link href="/products" className="back-link">
                ← Back to all products
            </Link>

            {loading && <p>Loading products...</p>}

            {!loading && error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && products.length === 0 && (
                <p>No products found in this category.</p>
            )}

            {!loading && !error && products.length > 0 && (
                <div className="product-grid">
                    {products.map(product => (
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