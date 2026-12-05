
import PropTypes from "prop-types"
import StatBadge from "./StatBadge"

type DashboardHeaderProps = {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: DashboardHeaderProps) {

    return (
        <header className="dashboard-header">

            <div className="header-content">
                <h1>{title}</h1>
                <p>{tagline}</p>
            </div>

            <nav className="navbar">
                <a href="#dashboard">Dashboard</a>
                <a href="#students">Students</a>
                <a href="#about">About</a>
            </nav>

            <div className="header-stats">

                <StatBadge
                    label="Favorite Students"
                    value={favoriteCount}
                />

            </div>

        </header>
    )
}

(DashboardHeader as any).propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}
