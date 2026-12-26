
"use client"

import { useState } from "react"
import Button from "@/custom_components/Button"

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

    const labelStyles =
        "mb-2 block text-sm font-semibold text-gray-700"

    const inputStyles =
        "w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/20"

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
        <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-5 sm:gap-6"
        >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

                {/* Product Name */}
                <div className="sm:col-span-2 min-w-0">
                    <label htmlFor="name" className={labelStyles}>
                        Product Name
                    </label>

                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        placeholder="Enter product name"
                        className={inputStyles}
                        required
                    />
                </div>

                {/* Description */}
                <div className="sm:col-span-2 min-w-0">
                    <label htmlFor="description" className={labelStyles}>
                        Description (Optional)
                    </label>

                    <textarea
                        id="description"
                        value={description}
                        onChange={event => setDescription(event.target.value)}
                        placeholder="Enter product description"
                        rows={4}
                        className={`${inputStyles} resize-y`}
                    />
                </div>

                {/* Price */}
                <div className="min-w-0">
                    <label htmlFor="price" className={labelStyles}>
                        Price
                    </label>

                    <input
                        id="price"
                        type="number"
                        value={price}
                        onChange={event => setPrice(event.target.value)}
                        placeholder="Enter price"
                        min="0"
                        step="0.01"
                        className={inputStyles}
                        required
                    />
                </div>

                {/* Stock */}
                <div className="min-w-0">
                    <label htmlFor="stock" className={labelStyles}>
                        Stock (Optional)
                    </label>

                    <input
                        id="stock"
                        type="number"
                        value={stock}
                        onChange={event => setStock(event.target.value)}
                        placeholder="Enter stock quantity"
                        min="0"
                        step="1"
                        className={inputStyles}
                    />
                </div>

                {/* Category */}
                <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="category" className={labelStyles}>
                        Category
                    </label>

                    <input
                        id="category"
                        type="text"
                        value={category}
                        onChange={event => setCategory(event.target.value)}
                        placeholder="e.g. Electronics"
                        className={inputStyles}
                        required
                    />
                </div>
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <input
                    id="isActive"
                    type="checkbox"
                    checked={isActive}
                    onChange={event => setIsActive(event.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-brand"
                />

                <label
                    htmlFor="isActive"
                    className="cursor-pointer text-sm font-medium text-gray-700"
                >
                    Active Product
                </label>
            </div>

            {/* Submit Button */}
            <div className="pt-1">
                <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full sm:w-auto"
                >
                    {submitting ? "Saving..." : submitLabel}
                </Button>
            </div>
        </form>
    )
}
