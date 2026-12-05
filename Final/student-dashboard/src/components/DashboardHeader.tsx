
import PropTypes from "prop-types"
import { Moon, Sun } from "lucide-react"
import StatBadge from "./StatBadge"
import { useTheme } from "../context/ThemeContext"
import { useStudent } from "../context/StudentContext"

type DashboardHeaderProps = {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {

    let { theme, toggleTheme } = useTheme()
    let { favoriteStudentIds } = useStudent()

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
                    value={favoriteStudentIds.length}
                />

                <button
                    className="theme-toggle-button"
                    onClick={toggleTheme}
                    aria-label={
                        theme === "light"
                            ? "Switch to dark mode"
                            : "Switch to light mode"
                    }
                    title={
                        theme === "light"
                            ? "Switch to dark mode"
                            : "Switch to light mode"
                    }
                >
                    {theme === "light" ? (
                        <>
                            <Moon size={19} />
                            <span>Dark Mode</span>
                        </>
                    ) : (
                        <>
                            <Sun size={19} />
                            <span>Light Mode</span>
                        </>
                    )}
                </button>

            </div>

        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}
