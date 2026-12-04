import PropTypes from "prop-types"

type StatBadgeProps = {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: StatBadgeProps) {

    return (
        <div className="stat-badge">
            <p className="stat-label">{label}</p>
            <h3 className="stat-value">{value}</h3>
        </div>
    )
}

(StatBadge as any).propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired
}