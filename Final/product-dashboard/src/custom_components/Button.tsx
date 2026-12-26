
import type { ReactNode, ButtonHTMLAttributes } from "react"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger"
    size?: "small" | "medium"
    children: ReactNode
}

export default function Button({
    variant = "primary",
    size = "medium",
    children,
    className = "",
    ...props
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-50"

    const sizes = {
        small: "px-4 py-2 text-sm",
        medium: "px-5 py-3 text-sm"
    }

    const variants = {
        primary:
            "bg-brand text-white shadow-sm hover:bg-brand-dark hover:shadow-md",
        secondary:
            "border border-gray-300 bg-white text-gray-800 hover:border-gray-400 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700",
        danger:
            "bg-red-600 text-white shadow-sm hover:bg-red-700 hover:shadow-md"
    }

    return (
        <button
            className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}
