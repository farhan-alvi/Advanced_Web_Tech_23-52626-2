
import type { Metadata } from "next"
import Navbar from "@/custom_components/Navbar"
import "./globals.css"

export const metadata: Metadata = {
    title: "ProductHub | Product Inventory",
    description: "A simple product inventory management application"
}

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <Navbar />
                {children}
            </body>
        </html>
    )
}
