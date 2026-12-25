
export default function AboutPage() {
    return (
        <main className="container">
            <section className="page-heading">
                <h1>About ProductHub</h1>

                <p>
                    ProductHub is a Product Inventory Application built
                    as part of the Practical Next.js Lab Series.
                </p>
            </section>

            <section className="info-card">
                <h2>About This Project</h2>

                <p>
                    This application demonstrates Next.js App Router,
                    reusable components, TypeScript, props, CSS Modules
                    and dynamic routing. It will gradually be connected
                    to a NestJS Product Inventory API.
                </p>
            </section>

            <section className="info-card">
                <h2>Student Information</h2>

                <p>
                    <strong>Name:</strong> Sk. Farhan Alvi
                </p>

                <p>
                    <strong>Student ID:</strong> 23-52626-2
                </p>

                <p>
                    <strong>Department:</strong> Computer Science and Engineering
                </p>

                <p>
                    <strong>University:</strong> American International University-Bangladesh
                </p>
            </section>
        </main>
    )
}
