
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import api from "@/lib/axios"
import ProductForm from "@/custom_components/ProductForm"
import type { ProductFormData } from "@/custom_components/ProductForm"

export default function NewProductPage() {
    const router = useRouter()
    const [error, setError] = useState("")

    async function handleCreateProduct(productData: ProductFormData) {
        try {
            setError("")

            await api.post("/products", productData)

            router.push("/products")
        } catch (error) {
            console.error("Failed to create product:", error)

            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message

                setError(
                    Array.isArray(message)
                        ? message.join(", ")
                        : message || "Failed to create product. Please try again."
                )
            } else {
                setError("Something went wrong while creating the product.")
            }

        }
    }

    return (
        <main className="container">
            <div className="page-heading">
                <h1>Add New Product</h1>
                <p>Enter the information below to add a product to your inventory.</p>
            </div>

            <div className="info-card">
                {error && (
                    <p className="error-message">{error}</p>
                )}

                <ProductForm
                    onSubmit={handleCreateProduct}
                    submitLabel="Create Product"
                />

                <Link href="/products" className="back-link">
                    ← Back to products
                </Link>
            </div>
        </main>
    )
}
