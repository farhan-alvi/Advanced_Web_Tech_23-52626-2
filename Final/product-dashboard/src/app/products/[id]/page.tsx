
"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import api from "@/lib/axios"
import Button from "@/custom_components/Button"
import PriceStockForm from "@/custom_components/PriceStockForm"
import type { Product } from "@/types/product"

export default function ProductDetailsPage() {
    const params = useParams<{ id: string }>()
    const id = params.id

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")

    async function loadProduct() {
        try {
            setLoading(true)
            setError("")

            const response = await api.get<Product>(`/products/${id}`)
            setProduct(response.data)
        } catch (error) {
            console.error("Failed to load product:", error)

            if (axios.isAxiosError(error)) {
                if (error.response?.status === 404) {
                    setError("Product not found")
                } else {
                    const backendMessage = error.response?.data?.message

                    setError(
                        Array.isArray(backendMessage)
                            ? backendMessage.join(", ")
                            : backendMessage || "Failed to load product."
                    )
                }
            } else {
                setError("Something went wrong.")
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
    let ignore = false

    async function fetchProduct() {
        try {
            const response = await api.get<Product>(`/products/${id}`)

            if (!ignore) {
                setProduct(response.data)
            }
        } catch (error) {
            console.error("Failed to load product:", error)

            if (!ignore) {
                if (axios.isAxiosError(error)) {
                    if (error.response?.status === 404) {
                        setError("Product not found")
                    } else {
                        const backendMessage = error.response?.data?.message

                        setError(
                            Array.isArray(backendMessage)
                                ? backendMessage.join(", ")
                                : backendMessage || "Failed to load product."
                        )
                    }
                } else {
                    setError("Something went wrong.")
                }
            }
        } finally {
            if (!ignore) {
                setLoading(false)
            }
        }
    }

    fetchProduct()

    return () => {
        ignore = true
    }
}, [id])

    async function handleUpdate(price: number, stock: number) {
        try {
            setError("")
            setMessage("")

            const response = await api.patch<Product>(`/products/${id}`, {
                price,
                stock
            })

            setProduct(response.data)
            setMessage("Product price and stock updated successfully.")
        } catch (error) {
            console.error("Failed to update product:", error)

            if (axios.isAxiosError(error)) {
                const backendMessage = error.response?.data?.message

                setError(
                    Array.isArray(backendMessage)
                        ? backendMessage.join(", ")
                        : backendMessage || "Failed to update product."
                )
            } else {
                setError("Something went wrong while updating the product.")
            }

            throw error
        }
    }

    async function handleToggle() {
        try {
            setError("")
            setMessage("")

            const response = await api.patch<Product>(
                `/products/${id}/toggle`
            )

            setProduct(response.data)
            setMessage("Product status updated successfully.")
        } catch (error) {
            console.error("Failed to toggle product status:", error)

            if (axios.isAxiosError(error)) {
                const backendMessage = error.response?.data?.message

                setError(
                    Array.isArray(backendMessage)
                        ? backendMessage.join(", ")
                        : backendMessage || "Failed to update product status."
                )
            } else {
                setError("Something went wrong.")
            }
        }
    }

    if (loading) {
        return (
            <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
                <div className="animate-pulse space-y-5">
                    <div className="h-9 w-1/2 rounded bg-gray-200" />
                    <div className="h-5 w-1/3 rounded bg-gray-200" />
                    <div className="h-64 rounded-xl bg-gray-200" />
                </div>
            </main>
        )
    }

    if (error && !product) {
        return (
            <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
                >
                    {error}
                </div>

                <Link
                    href="/products"
                    className="mt-6 inline-flex font-semibold text-brand hover:text-brand-dark hover:underline"
                >
                    ← Back to products
                </Link>
            </main>
        )
    }

    if (!product) {
        return null
    }

    return (
        <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    {product.name}
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Complete product information
                </p>
            </div>

            {/* Feedback Messages */}
            {error && (
                <div
                    role="alert"
                    className="mb-5 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {message && (
                <div
                    role="status"
                    className="mb-5 rounded-lg border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-800"
                >
                    {message}
                </div>
            )}

            {/* Product Information */}
            <section className="rounded-xl border border-[#e4e8e1] bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-bold text-gray-900">
                        Product Information
                    </h2>

                    <span
                        className={`rounded-full px-4 py-2 text-xs font-semibold ${
                            product.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-600"
                        }`}
                    >
                        {product.isActive ? "Active" : "Inactive"}
                    </span>
                </div>

                <div className="divide-y divide-gray-100">
                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Product ID:</strong>{" "}
                        {product.id}
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Name:</strong>{" "}
                        {product.name}
                    </p>

                    <p className="py-4 text-sm leading-6 text-gray-600">
                        <strong className="text-gray-900">Description:</strong>{" "}
                        {product.description || "No description"}
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Price:</strong>{" "}
                        <span className="font-bold text-brand">
                            ৳{Number(product.price).toLocaleString("en-BD", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Stock:</strong>{" "}
                        {product.stock}
                        {product.stock < 10 && (
                            <span className="ml-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                                Low Stock
                            </span>
                        )}
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Category:</strong>{" "}
                        {product.category}
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Created At:</strong>{" "}
                        {new Date(product.createdAt).toLocaleString()}
                    </p>

                    <p className="py-4 text-sm text-gray-600">
                        <strong className="text-gray-900">Updated At:</strong>{" "}
                        {new Date(product.updatedAt).toLocaleString()}
                    </p>
                </div>

                {/* Product Actions */}
                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                    <Button
                        type="button"
                        size="small"
                        variant="secondary"
                        onClick={handleToggle}
                    >
                        {product.isActive
                            ? "Deactivate Product"
                            : "Activate Product"}
                    </Button>

                    <Link
                        href={`/products/${id}/edit`}
                        className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark hover:shadow-md"
                    >
                        Edit Product
                    </Link>
                </div>

                {/* Price and Stock Form */}
                <div className="mt-8 border-t border-gray-100 pt-8">
                    <PriceStockForm
                        key={product.id}
                        initialPrice={product.price}
                        initialStock={product.stock}
                        onSubmit={handleUpdate}
                    />
                </div>

                <Link
                    href="/products"
                    className="mt-6 inline-flex font-semibold text-brand transition hover:text-brand-dark hover:underline"
                >
                    ← Back to products
                </Link>
            </section>
        </main>
    )
}
