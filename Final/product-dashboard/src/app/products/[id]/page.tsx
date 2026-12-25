
"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import api from "@/lib/axios"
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
        loadProduct()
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
            <main className="container">
                <p>Loading product details...</p>
            </main>
        )
    }

    if (error && !product) {
        return (
            <main className="container">
                <p className="error-message">{error}</p>
                <Link href="/products" className="back-link">
                    ← Back to products
                </Link>
            </main>
        )
    }

    if (!product) {
        return null
    }

    return (
        <main className="container">
            <div className="page-heading">
                <h1>{product.name}</h1>
                <p>Complete product information</p>
            </div>

            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            <div className="info-card">
                <div className="product-information">
                    <p><strong>Product ID:</strong> {product.id}</p>
                    <p><strong>Name:</strong> {product.name}</p>
                    <p>
                        <strong>Description:</strong>{" "}
                        {product.description || "No description"}
                    </p>
                    <p>
                        <strong>Price:</strong> $
                        {Number(product.price).toFixed(2)}
                    </p>
                    <p><strong>Stock:</strong> {product.stock}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p>
                        <strong>Status:</strong>{" "}
                        {product.isActive ? "Active" : "Inactive"}
                    </p>
                    <p>
                        <strong>Created At:</strong>{" "}
                        {new Date(product.createdAt).toLocaleString()}
                    </p>
                    <p>
                        <strong>Updated At:</strong>{" "}
                        {new Date(product.updatedAt).toLocaleString()}
                    </p>
                </div>

                <button
                    type="button"
                    className="toggle-button"
                    onClick={handleToggle}
                >
                    {product.isActive ? "Deactivate Product" : "Activate Product"}
                </button>

                <Link
    href={`/products/${id}/edit`}
    className="edit-product-link"
>
    Edit Product
</Link>

                <PriceStockForm
                    key={product.id}
                    initialPrice={product.price}
                    initialStock={product.stock}
                    onSubmit={handleUpdate}
                />

                <Link href="/products" className="back-link">
                    ← Back to products
                </Link>
            </div>
        </main>
    )
}
