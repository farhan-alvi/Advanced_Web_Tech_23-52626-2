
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
    const [togglingId, setTogglingId] = useState<number | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)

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
                const backendMessage = error.response?.data?.message

                setError(
                    Array.isArray(backendMessage)
                        ? backendMessage.join(", ")
                        : backendMessage || "Failed to load products."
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

    async function handleToggle(productId: number) {
        try {
            setError("")
            setTogglingId(productId)

            const response = await api.patch<Product>(
                `/products/${productId}/toggle`
            )

            setProducts(currentProducts =>
                currentProducts.map(product =>
                    product.id === productId ? response.data : product
                )
            )
        } catch (error) {
            console.error("Failed to toggle product:", error)

            if (axios.isAxiosError(error)) {
                const backendMessage = error.response?.data?.message

                setError(
                    Array.isArray(backendMessage)
                        ? backendMessage.join(", ")
                        : backendMessage || "Failed to update product status."
                )
            } else {
                setError("Something went wrong while updating product status.")
            }
        } finally {
            setTogglingId(null)
        }
    }

    async function handleDelete(productId: number, productName: string) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${productName}"? This action cannot be undone.`
        )

        if (!confirmed) {
            return
        }

        try {
            setError("")
            setDeletingId(productId)

            await api.delete(`/products/${productId}`)

            setProducts(currentProducts =>
                currentProducts.filter(product => product.id !== productId)
            )
        } catch (error) {
            console.error("Failed to delete product:", error)

            if (axios.isAxiosError(error)) {
                const backendMessage = error.response?.data?.message

                setError(
                    Array.isArray(backendMessage)
                        ? backendMessage.join(", ")
                        : backendMessage || "Failed to delete product."
                )
            } else {
                setError("Something went wrong while deleting the product.")
            }
        } finally {
            setDeletingId(null)
        }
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

            {error && (
                <p className="error-message">{error}</p>
            )}

            {loading && <p>Loading products...</p>}

            {!loading && !error && products.length === 0 && (
                <p>No products found.</p>
            )}

            {!loading && products.length > 0 && (
                <div className="product-grid">
                    {products.map(product => (
                        <div className="product-list-item" key={product.id}>
                            <ProductCard product={product} />

                            <button
                                type="button"
                                className="toggle-button"
                                onClick={() => handleToggle(product.id)}
                                disabled={
                                    togglingId === product.id ||
                                    deletingId === product.id
                                }
                            >
                                {togglingId === product.id
                                    ? "Updating..."
                                    : product.isActive
                                        ? "Deactivate"
                                        : "Activate"}
                            </button>

                            <button
                                type="button"
                                className="delete-button"
                                onClick={() =>
                                    handleDelete(product.id, product.name)
                                }
                                disabled={
                                    deletingId === product.id ||
                                    togglingId === product.id
                                }
                            >
                                {deletingId === product.id
                                    ? "Deleting..."
                                    : "Delete Product"}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </main>
    )
}
