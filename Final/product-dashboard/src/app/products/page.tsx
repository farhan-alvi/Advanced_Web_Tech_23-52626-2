
import ProductCard from "@/custom_components/ProductCard"
import { products } from "@/data/products"

export default function ProductsPage() {
    return (
        <main className="container">
            <section className="page-heading">
                <h1>Our Products</h1>

                <p>
                    Browse all products available in our inventory.
                </p>
            </section>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </main>
    )
}
