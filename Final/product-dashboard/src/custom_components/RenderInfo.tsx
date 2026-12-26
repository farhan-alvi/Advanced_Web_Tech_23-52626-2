
type RenderInfoProps = {
    renderingType: string
    renderedAt: string
}

export default function RenderInfo({
    renderingType,
    renderedAt
}: RenderInfoProps) {
    return (
        <div className="mb-6 rounded-xl border border-lime-200 bg-lime-50 p-5 dark:border-lime-900 dark:bg-lime-950">
            <h2 className="text-lg font-bold text-lime-900 dark:text-lime-200">
                {renderingType}
            </h2>

            <p className="mt-2 text-sm text-lime-800 dark:text-lime-300">
                Rendered at: {renderedAt}
            </p>
        </div>
    )
}
