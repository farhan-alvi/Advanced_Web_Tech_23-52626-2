"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import ProductCard from "@/custom_components/ProductCard"
import api from "@/lib/axios"
import type { Product } from "@/types/product"

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [searchTerm, setSearchTerm] = useState("")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    async function loadProducts(keyword = "") {
        try {
            setLoading(true)
            setError("")

            let response

            if (keyword.trim() === "") {
                response = await api.get<Product[]>("/products")
            } else {
                response = await api.get<Product[]>("/products/search", {
                    params: {
                        keyword: keyword.trim()
                    }
                })
            }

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

    useEffect(() => {
        loadProducts()
    }, [])

    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        loadProducts(searchTerm)
    }

    const categories = Array.from(
        new Set(products.map(product => product.category))
    )

    return (
        <main className="container">
            <div className="page-heading">
    <h1>All Products</h1>
    <p>Browse and manage your product inventory.</p>

    <Link href="/products/new" className="add-product-link">
        + Add New Product
    </Link>
</div>

            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={event => setSearchTerm(event.target.value)}
                    placeholder="Search products by name or keyword..."
                />

                <button type="submit">Search</button>

                <button
                    type="button"
                    onClick={() => {
                        setSearchTerm("")
                        loadProducts()
                    }}
                >
                    Clear
                </button>
            </form>

            <section className="category-section">
                <h2>Browse by Category</h2>

                <div className="category-list">
                    {categories.map(category => (
                        <Link
                            key={category}
                            href={`/products/category/${encodeURIComponent(category)}`}
                            className="category-link"
                        >
                            {category}
                        </Link>
                    ))}
                </div>
            </section>

            {loading && <p>Loading products...</p>}

            {!loading && error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && products.length === 0 && (
                <p>No products found.</p>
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