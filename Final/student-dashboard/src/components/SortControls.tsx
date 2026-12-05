
import PropTypes from "prop-types"

type SortControlsProps = {
    sortOption: string,
    setSortOption: (sortOption: string) => void
}

export default function SortControls({ sortOption, setSortOption }: SortControlsProps) {

    function handleSortChange(event: React.ChangeEvent<HTMLSelectElement>) {
        setSortOption(event.target.value)
    }

    return (
        <div className="sort-controls">
            <label htmlFor="sortStudents">Sort Students:</label>
            <select
                id="sortStudents"
                value={sortOption}
                onChange={handleSortChange}
            >
                <option value="default">Default Order</option>
                <option value="name">Name (A–Z)</option>
                <option value="gpa">GPA (High to Low)</option>
            </select>
        </div>
    )
}

SortControls.propTypes = {
    sortOption: PropTypes.string.isRequired,
    setSortOption: PropTypes.func.isRequired
}
