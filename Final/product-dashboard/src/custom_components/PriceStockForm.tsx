
"use client"

import { useState } from "react"

type PriceStockFormProps = {
    initialPrice: number | string
    initialStock: number
    onSubmit: (price: number, stock: number) => Promise<void>
}

export default function PriceStockForm({
    initialPrice,
    initialStock,
    onSubmit
}: PriceStockFormProps) {
    const [price, setPrice] = useState(String(initialPrice))
    const [stock, setStock] = useState(String(initialStock))
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        try {
            setSubmitting(true)
            await onSubmit(Number(price), Number(stock))
        } catch {
            // The parent page handles and displays the error.
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form className="price-stock-form" onSubmit={handleSubmit}>
            <h2>Update Price and Stock</h2>

            <div className="form-group">
                <label htmlFor="update-price">Price</label>
                <input
                    id="update-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={event => setPrice(event.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="update-stock">Stock</label>
                <input
                    id="update-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={stock}
                    onChange={event => setStock(event.target.value)}
                    required
                />
            </div>

            <button type="submit" disabled={submitting}>
                {submitting ? "Updating..." : "Update Price and Stock"}
            </button>
        </form>
    )
}
