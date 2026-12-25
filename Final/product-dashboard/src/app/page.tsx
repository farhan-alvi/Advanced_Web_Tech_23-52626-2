
import ProductCard from "@/custom_components/ProductCard"
import { products } from "@/data/products"

export default function Home() {
    const totalProducts = products.length

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    )

    return (
        <main className="container">
            <section className="page-heading">
                <h1>Welcome to ProductHub</h1>

                <p>
                    A simple and efficient platform for managing and exploring
                    your product inventory.
                </p>
            </section>

            <section className="stats-grid">
                <div className="stat-card">
                    <h2>{totalProducts}</h2>
                    <p>Total Products</p>
                </div>

                <div className="stat-card">
                    <h2>{activeProducts}</h2>
                    <p>Active Products</p>
                </div>

                <div className="stat-card">
                    <h2>{totalStock}</h2>
                    <p>Total Stock</p>
                </div>
            </section>

            <section>
                <div className="page-heading">
                    <h1>Featured Products</h1>
                    <p>
                        Explore some of the products available in our inventory.
                    </p>
                </div>

                <div className="product-grid">
                    {products.slice(0, 3).map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            </section>
        </main>
    )
}
