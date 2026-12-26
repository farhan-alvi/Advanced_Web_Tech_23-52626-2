
"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import ProductCard from "@/custom_components/ProductCard"
import Button from "@/custom_components/Button"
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
        let ignore = false

        async function fetchInitialProducts() {
            try {
                const response = await api.get<Product[]>("/products")

                if (!ignore) {
                    setProducts(response.data)
                }
            } catch (error) {
                console.error("Failed to load products:", error)

                if (!ignore) {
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
                }
            } finally {
                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        fetchInitialProducts()

        return () => {
            ignore = true
        }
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
        <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
            {/* Page Heading */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        All Products
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Browse and manage your product inventory.
                    </p>
                </div>

                <Link
                    href="/products/new"
                    className="inline-flex items-center justify-center rounded-lg bg-[#3f6212] px-5 py-3 text-sm font-semibold !text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#365314] hover:shadow-md"
                >
                    + Add New Product
                </Link>
            </div>

            {/* Search */}
            <form
                onSubmit={handleSearch}
                className="mb-8 flex flex-col gap-3 sm:flex-row"
            >
                <input
                    type="text"
                    value={searchTerm}
                    onChange={event => setSearchTerm(event.target.value)}
                    placeholder="Search products by name or keyword..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#3f6212] focus:ring-2 focus:ring-lime-100"
                />

                <Button type="submit" disabled={loading}>
                    Search
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                        setSearchTerm("")
                        loadProducts()
                    }}
                    disabled={loading}
                >
                    Clear
                </Button>
            </form>

            {/* Categories */}
            <section className="mb-8">
                <h2 className="mb-4 text-xl font-bold text-gray-900">
                    Browse by Category
                </h2>

                <div className="flex flex-wrap gap-3">
                    {categories.map(category => (
                        <Link
                            key={category}
                            href={`/products/category/${encodeURIComponent(category)}`}
                            className="rounded-full bg-lime-100 px-4 py-2 text-sm font-semibold !text-[#3f6212] transition-colors hover:bg-[#3f6212] hover:!text-white"
                        >
                            {category}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="mb-6 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Loading Skeletons */}
            {loading && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-5 h-6 w-24 rounded-full bg-gray-200" />
                            <div className="mb-3 h-6 w-3/4 rounded bg-gray-200" />
                            <div className="mb-2 h-4 w-full rounded bg-gray-200" />
                            <div className="mb-6 h-4 w-2/3 rounded bg-gray-200" />
                            <div className="mb-5 h-6 w-1/2 rounded bg-gray-200" />
                            <div className="h-4 w-28 rounded bg-gray-200" />
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && products.length === 0 && (
                <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
                    <h2 className="text-lg font-semibold text-gray-800">
                        No products found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Try another search or add a new product.
                    </p>
                </div>
            )}

            {/* Product Grid */}
            {!loading && products.length > 0 && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map(product => (
                        <div
                            key={product.id}
                            className="flex flex-col gap-3"
                        >
                            <ProductCard product={product} />

                            <div className="flex flex-wrap gap-2">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    className="flex-1"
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
                                </Button>

                                <Button
                                    type="button"
                                    variant="danger"
                                    className="flex-1"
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
                                        : "Delete"}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    )
}
