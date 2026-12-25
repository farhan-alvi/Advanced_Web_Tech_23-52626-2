
import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"

type ProductDetailsProps = {
    params: Promise<{
        id: string
    }>
}

export default async function ProductDetailsPage({
    params
}: ProductDetailsProps) {
    const { id } = await params

    const product = products.find(
        (item) => item.id === Number(id)
    )

    if (!product) {
        notFound()
    }

    return (
        <main className="container">
            <section className="page-heading">
                <h1>Product Details</h1>
                <p>Complete information about this product.</p>
            </section>

            <section className="info-card">
                <h2>{product.name}</h2>

                <div className="product-information">
                    <p>
                        <strong>Product ID:</strong> {product.id}
                    </p>

                    <p>
                        <strong>Name:</strong> {product.name}
                    </p>

                    <p>
                        <strong>Description:</strong>{" "}
                        {product.description ?? "No description"}
                    </p>

                    <p>
                        <strong>Price:</strong>{" "}
                        ৳{product.price.toLocaleString("en-BD")}
                    </p>

                    <p>
                        <strong>Stock:</strong> {product.stock}
                    </p>

                    <p>
                        <strong>Category:</strong> {product.category}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {product.isActive ? "Active" : "Inactive"}
                    </p>

                    <p>
                        <strong>Created At:</strong> {product.createdAt}
                    </p>

                    <p>
                        <strong>Updated At:</strong> {product.updatedAt}
                    </p>
                </div>

                <Link href="/products" className="back-link">
                    ← Back to products
                </Link>
            </section>
        </main>
    )
}
