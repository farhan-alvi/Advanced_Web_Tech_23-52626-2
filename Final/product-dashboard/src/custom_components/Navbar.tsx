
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
            <div className="mx-auto flex min-h-[82px] max-w-[1200px] items-center justify-between px-6 py-4">
                <Link
                    href="/"
                    onClick={closeMenu}
                    className="!text-[#3f6212] text-[27px] font-bold tracking-tight transition-colors hover:!text-[#365314]"
                >
                    ProductHub
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`transition-colors ${
                                isActive(link.href)
                                    ? "font-bold !text-[#3f6212]"
                                    : "font-medium text-gray-600 hover:!text-[#3f6212]"
                            } text-sm`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <Button
                    type="button"
                    variant="secondary"
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "Close ✕" : "Menu ☰"}
                </Button>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-gray-200 bg-white px-6 py-4 shadow-md md:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col gap-2">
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
