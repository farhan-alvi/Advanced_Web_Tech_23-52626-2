
"use client"

import { useState } from "react"

export type ProductFormData = {
    name: string
    description?: string
    price: number
    stock?: number
    category: string
    isActive: boolean
}

type ProductFormProps = {
    initialValues?: Partial<ProductFormData>
    onSubmit: (data: ProductFormData) => Promise<void>
    submitLabel: string
}

export default function ProductForm({
    initialValues,
    onSubmit,
    submitLabel
}: ProductFormProps) {
    const [name, setName] = useState(initialValues?.name || "")
    const [description, setDescription] = useState(
        initialValues?.description || ""
    )
    const [price, setPrice] = useState(
        initialValues?.price?.toString() || ""
    )
    const [stock, setStock] = useState(
        initialValues?.stock?.toString() || ""
    )
    const [category, setCategory] = useState(
        initialValues?.category || ""
    )
    const [isActive, setIsActive] = useState(
        initialValues?.isActive ?? true
    )
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const productData: ProductFormData = {
            name: name.trim(),
            price: Number(price),
            category: category.trim(),
            isActive
        }

        if (description.trim() !== "") {
            productData.description = description.trim()
        }

        if (stock.trim() !== "") {
            productData.stock = Number(stock)
        }

        try {
    setSubmitting(true)
    await onSubmit(productData)
} catch {
    // The parent page handles and displays the error.
} finally {
    setSubmitting(false)
}
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name">Product Name</label>
                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Enter product name"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description (Optional)</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    placeholder="Enter product description"
                    rows={4}
                />
            </div>

            <div className="form-group">
                <label htmlFor="price">Price</label>
                <input
                    id="price"
                    type="number"
                    value={price}
                    onChange={event => setPrice(event.target.value)}
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="stock">Stock (Optional)</label>
                <input
                    id="stock"
                    type="number"
                    value={stock}
                    onChange={event => setStock(event.target.value)}
                    placeholder="Enter stock quantity"
                    min="0"
                />
            </div>

            <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                    id="category"
                    type="text"
                    value={category}
                    onChange={event => setCategory(event.target.value)}
                    placeholder="e.g. Electronics"
                    required
                />
            </div>

            <div className="form-checkbox">
                <input
                    id="isActive"
                    type="checkbox"
                    checked={isActive}
                    onChange={event => setIsActive(event.target.checked)}
                />
                <label htmlFor="isActive">Active Product</label>
            </div>

            <button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : submitLabel}
            </button>
        </form>
    )
}
