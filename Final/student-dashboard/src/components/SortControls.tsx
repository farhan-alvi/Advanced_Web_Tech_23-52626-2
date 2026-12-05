
import type React from "react"
import PropTypes from "prop-types"
import { useStudent } from "../context/StudentContext"

export default function SortControls() {

    let { sortOption, setSortOption } = useStudent()

    function handleSortChange(event: React.ChangeEvent<HTMLSelectElement>) {
        setSortOption(event.target.value as "default" | "name" | "gpa")
    }

    return (
        <div className="sort-controls">

            <label htmlFor="sortStudents">
                Sort Students:
            </label>

            <select
                id="sortStudents"
                value={sortOption}
                onChange={handleSortChange}
            >
                <option value="default">Default Order</option>
                <option value="name">Name (A-Z)</option>
                <option value="gpa">GPA (High to Low)</option>
            </select>

        </div>
    )
}

SortControls.propTypes = {}
