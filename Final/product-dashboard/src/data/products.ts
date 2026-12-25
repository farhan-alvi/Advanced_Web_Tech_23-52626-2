
import type { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "Comfortable wireless headphones with excellent sound quality.",
        price: 2499,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-20T10:00:00.000Z",
        updatedAt: "2026-12-20T10:00:00.000Z"
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "A stylish smartwatch for tracking your daily activities.",
        price: 3999,
        stock: 15,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-21T10:00:00.000Z",
        updatedAt: "2026-12-21T10:00:00.000Z"
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        description: "A comfortable cotton T-shirt for everyday use.",
        price: 650,
        stock: 40,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-22T10:00:00.000Z",
        updatedAt: "2026-12-22T10:00:00.000Z"
    },
    {
        id: 4,
        name: "Running Shoes",
        description: "Lightweight running shoes designed for comfort.",
        price: 3200,
        stock: 8,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-23T10:00:00.000Z",
        updatedAt: "2026-12-23T10:00:00.000Z"
    },
    {
        id: 5,
        name: "Programming Book",
        description: null,
        price: 850,
        stock: 0,
        category: "Books",
        isActive: false,
        createdAt: "2026-12-24T10:00:00.000Z",
        updatedAt: "2026-12-24T10:00:00.000Z"
    },
    {
        id: 6,
        name: "Web Development Guide",
        description: "Learn modern web development concepts and techniques.",
        price: 1100,
        stock: 12,
        category: "Books",
        isActive: true,
        createdAt: "2026-12-25T10:00:00.000Z",
        updatedAt: "2026-12-25T10:00:00.000Z"
    }
]
