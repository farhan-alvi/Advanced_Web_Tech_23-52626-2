
"use client"

import { useState } from "react"
import Button from "@/custom_components/Button"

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

    const labelStyles =
        "mb-2 block text-sm font-semibold text-gray-700"

    const inputStyles =
        "w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"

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
        <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:gap-6 sm:p-6"
        >
            <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Update Price and Stock
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

                {/* Price */}
                <div className="min-w-0">
                    <label
                        htmlFor="update-price"
                        className={labelStyles}
                    >
                        Price
                    </label>

                    <input
                        id="update-price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={price}
                        onChange={event => setPrice(event.target.value)}
                        className={inputStyles}
                        required
                    />
                </div>

                {/* Stock */}
                <div className="min-w-0">
                    <label
                        htmlFor="update-stock"
                        className={labelStyles}
                    >
                        Stock
                    </label>

                    <input
                        id="update-stock"
                        type="number"
                        min="0"
                        step="1"
                        value={stock}
                        onChange={event => setStock(event.target.value)}
                        className={inputStyles}
                        required
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="pt-1">
                <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="w-full sm:w-auto"
                >
                    {submitting ? "Updating..." : "Update Price and Stock"}
                </Button>
            </div>
        </form>
    )
}
