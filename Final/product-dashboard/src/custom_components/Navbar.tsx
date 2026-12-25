
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()

    function getLinkClass(path: string) {
        return pathname === path ? "nav-link active-link" : "nav-link"
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link href="/" className="navbar-logo">
                    ProductHub
                </Link>

                <div className="navbar-links">
                    <Link href="/" className={getLinkClass("/")}>
                        Home
                    </Link>

                    <Link href="/products" className={getLinkClass("/products")}>
                        Products
                    </Link>

                    <Link href="/about" className={getLinkClass("/about")}>
                        About
                    </Link>

                    <Link href="/help" className={getLinkClass("/help")}>
                        Help
                    </Link>
                </div>
            </div>
        </nav>
    )
}
