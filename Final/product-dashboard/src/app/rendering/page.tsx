
import Link from "next/link"

const renderingMethods = [
    {
        name: "Client-Side Rendering (CSR)",
        href: "/rendering/csr",
        description: "Data is loaded in the browser after the page loads."
    },
    {
        name: "Server-Side Rendering (SSR)",
        href: "/rendering/ssr",
        description: "Data is requested and rendered on the server for each request."
    },
    {
        name: "Static Site Generation (SSG)",
        href: "/rendering/ssg",
        description: "The page is generated during the build and can be revalidated."
    }
]

export default function RenderingPage() {
    return (
        <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-10 sm:px-6 lg:px-8">
            <h1 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white">
                Next.js Rendering Methods
            </h1>

            <p className="mb-8 text-gray-600 dark:text-gray-300">
                Explore the three rendering methods using our product inventory API.
            </p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {renderingMethods.map(method => (
                    <Link
                        key={method.href}
                        href={method.href}
                        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                    >
                        <h2 className="text-lg font-bold text-brand dark:text-lime-400">
                            {method.name}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                            {method.description}
                        </p>

                        <span className="mt-5 inline-block font-semibold text-brand dark:text-lime-400">
                            Explore →
                        </span>
                    </Link>
                ))}
            </div>
        </main>
    )
}
