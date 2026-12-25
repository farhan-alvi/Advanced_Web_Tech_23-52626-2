
import Link from "next/link"
import type { Product } from "@/types/product"
import styles from "./ProductCard.module.css"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.content}>
                <span className={styles.category}>
                    {product.category}
                </span>

                <h2>{product.name}</h2>

                <p className={styles.description}>
                    {product.description ?? "No description"}
                </p>

                <div className={styles.details}>
                    <h3>৳{product.price.toLocaleString("en-BD")}</h3>

                    <span>
                        Stock: {product.stock}
                    </span>
                </div>

                <span className={product.isActive ? styles.active : styles.inactive}>
                    {product.isActive ? "Active" : "Inactive"}
                </span>

                <Link
                    href={`/products/${product.id}`}
                    className={styles.detailsLink}
                >
                    View details →
                </Link>
            </div>
        </div>
    )
}
