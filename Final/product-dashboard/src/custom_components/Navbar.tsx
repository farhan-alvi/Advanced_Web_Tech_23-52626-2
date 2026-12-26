
"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Button from "@/custom_components/Button"
import ThemeToggle from "@/custom_components/ThemeToggle"

export default function Navbar() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Rendering", href: "/rendering" },
    { name: "About", href: "/about" },
    { name: "Help", href: "/help" }
]

    function isActive(href: string) {
        if (href === "/") {
            return pathname === "/"
        }

        return pathname === href || pathname.startsWith(`${href}/`)
    }

    function closeMenu() {
        setMenuOpen(false)
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:min-h-[82px] sm:px-6 sm:py-4">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="shrink-0 !text-[#3f6212] dark:!text-white text-2xl font-bold tracking-tight transition-colors hover:!text-[#365314] dark:hover:!text-lime-300 sm:text-[27px]"
                >
                    ProductHub
                </Link>

                <div className="hidden items-center gap-6 md:flex lg:gap-8">
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-sm transition-colors ${
                                isActive(link.href)
                                    ? "font-bold text-brand"
                                    : "font-medium text-gray-600 hover:text-brand dark:text-gray-300"
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <ThemeToggle />

                    <Button
                        type="button"
                        variant="secondary"
                        className="shrink-0 px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm md:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? "Close ✕" : "Menu ☰"}
                    </Button>
                </div>
            </div>

            {menuOpen && (
                <div className="border-t border-gray-200 bg-white px-4 py-4 shadow-md dark:border-gray-700 dark:bg-gray-900 sm:px-6 md:hidden">
                    <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className={`rounded-lg px-4 py-3 text-sm transition-colors ${
                                    isActive(link.href)
                                        ? "bg-lime-100 font-bold text-brand-dark dark:bg-lime-950 dark:text-lime-300"
                                        : "font-medium text-gray-600 hover:bg-gray-100 hover:text-brand dark:text-gray-300 dark:hover:bg-gray-800"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}
