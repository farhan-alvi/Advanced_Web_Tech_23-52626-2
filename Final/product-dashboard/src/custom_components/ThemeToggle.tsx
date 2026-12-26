
"use client"

import { useEffect, useSyncExternalStore } from "react"

function subscribe(callback: () => void) {
    window.addEventListener("storage", callback)
    window.addEventListener("theme-change", callback)

    return () => {
        window.removeEventListener("storage", callback)
        window.removeEventListener("theme-change", callback)
    }
}

function getSnapshot() {
    return localStorage.getItem("theme") === "dark"
}

function getServerSnapshot() {
    return false
}

export default function ThemeToggle() {
    const isDark = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    )

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark)
    }, [isDark])

    function toggleTheme() {
        const nextTheme = !isDark

        localStorage.setItem("theme", nextTheme ? "dark" : "light")
        document.documentElement.classList.toggle("dark", nextTheme)
        window.dispatchEvent(new Event("theme-change"))
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
        >
            {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
    )
}
