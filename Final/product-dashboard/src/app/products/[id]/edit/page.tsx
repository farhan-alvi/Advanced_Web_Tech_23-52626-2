
"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import api from "@/lib/axios"
import ProductForm from "@/custom_components/ProductForm"
import type { ProductFormData } from "@/custom_components/ProductForm"
import type { Product } from "@/types/product"

export default function EditProductPage() {
    const params = useParams<{ id: string }>()
    const id = params.id
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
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
                        const message = error.response?.data?.message

                        setError(
                            Array.isArray(message)
                                ? message.join(", ")
                                : message || "Failed to load product."
                        )
                    }
                } else {
                    setError("Something went wrong while loading the product.")
                }
            } finally {
                setLoading(false)
            }
        }

        loadProduct()
    }, [id])

    async function handleUpdateProduct(formData: ProductFormData) {
        try {
            setError("")

            const updatedProduct = {
                name: formData.name,
                description: formData.description ?? null,
                price: Number(formData.price),
                stock: formData.stock ?? 0,
                category: formData.category,
                isActive: formData.isActive
            }

            await api.put(`/products/${id}`, updatedProduct)

            router.push(`/products/${id}`)
        } catch (error) {
            console.error("Failed to update product:", error)

            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message

                setError(
                    Array.isArray(message)
                        ? message.join(", ")
                        : message || "Failed to update product."
                )
            } else {
                setError("Something went wrong while updating the product.")
            }
        }
    }

    if (loading) {
        return (
            <main className="container">
                <p>Loading product information...</p>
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
                <h1>Edit Product</h1>
                <p>Update the information for {product.name}.</p>
            </div>

            <div className="info-card">
                {error && (
                    <p className="error-message">{error}</p>
                )}

                <ProductForm
                    key={product.id}
                    initialValues={{
                        name: product.name,
                        description: product.description ?? "",
                        price: Number(product.price),
                        stock: product.stock,
                        category: product.category,
                        isActive: product.isActive
                    }}
                    onSubmit={handleUpdateProduct}
                    submitLabel="Save Changes"
                />

                <Link
                    href={`/products/${id}`}
                    className="back-link"
                >
                    ← Back to product details
                </Link>
            </div>
        </main>
    )
}
