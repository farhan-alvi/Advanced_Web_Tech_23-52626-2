import type React from "react"
import PropTypes from "prop-types"
import { Search } from "lucide-react"

type SearchBarProps = {
    searchQuery: string,
    setSearchQuery: (value: string) => void
}

export default function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {

    function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchQuery(event.target.value)
    }

    return (
        <div className="search-section">

            <div className="search-box">

                <Search className="search-icon" size={25} />

                <input
                    type="text"
                    placeholder="Search students by name, major, or course..."
                    value={searchQuery}
                    onChange={handleSearch}
                    className="search-input"
                />

                <span className="search-label">SEARCH</span>

            </div>

            <p className="search-description">
                Find students quickly using their name or major.
            </p>

        </div>
    )
}

(SearchBar as any).propTypes = {
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired
}