
"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Button from "@/custom_components/Button"

export default function Navbar() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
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
        <nav className="sticky top-0 z-50 border-b border-[#e4e8e1] bg-white shadow-sm">
            <div className="mx-auto flex min-h-[72px] max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:min-h-[82px] sm:px-6 sm:py-4">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="shrink-0 !text-[#3f6212] text-2xl font-bold tracking-tight transition-colors hover:!text-[#365314] sm:text-[27px]"
                >
                    ProductHub
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-6 md:flex lg:gap-8">
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-sm transition-colors ${
                                isActive(link.href)
                                    ? "font-bold !text-[#3f6212]"
                                    : "font-medium text-gray-600 hover:!text-[#3f6212]"
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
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

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-gray-200 bg-white px-4 py-4 shadow-md sm:px-6 md:hidden">
                    <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className={`rounded-lg px-4 py-3 text-sm transition-colors ${
                                    isActive(link.href)
                                        ? "bg-lime-100 font-bold !text-[#365314]"
                                        : "font-medium text-gray-600 hover:bg-gray-100 hover:!text-[#3f6212]"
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
