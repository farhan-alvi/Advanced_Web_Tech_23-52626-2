
import { useEffect, useState } from "react"
import type { ChangeEvent } from "react"
import DashboardHeader from "./components/DashboardHeader"
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import LoadingSpinner from "./components/LoadingSpinner"
import SearchBar from "./components/SearchBar"
import SortControls from "./components/SortControls"
import { students } from "./data/students"
import type { Student } from "./types/student"

export default function App() {

    let [studentList, setStudentList] = useState<Student[]>([])
    let [loading, setLoading] = useState(true)
    let [searchQuery, setSearchQuery] = useState("")
    let [favoriteStudentIds, setFavoriteStudentIds] = useState<string[]>([])
    let [sortOption, setSortOption] = useState("default")

    useEffect(() => {
        function fetchStudents() {
            setTimeout(() => {
                setStudentList(students)
                setLoading(false)
            }, 1500)
        }

        fetchStudents()
    }, [])

    function updateFavoriteCount(studentId: string, isFavorite: boolean) {
        if (isFavorite) {
            setFavoriteStudentIds((previousIds) => {
                if (previousIds.includes(studentId)) {
                    return previousIds
                }

                return [...previousIds, studentId]
            })
        } else {
            setFavoriteStudentIds((previousIds) =>
                previousIds.filter((id) => id !== studentId)
            )
        }
    }

    let filteredStudents = studentList.filter((student) => {
        return (
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.major.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })

    let sortedStudents = [...filteredStudents]

    if (sortOption === "name") {
        sortedStudents.sort((studentA, studentB) =>
            studentA.name.localeCompare(studentB.name)
        )
    } else if (sortOption === "gpa") {
        sortedStudents.sort((studentA, studentB) =>
            studentB.gpa - studentA.gpa
        )
    }

    useEffect(() => {
        document.title = `Student Dashboard | ${filteredStudents.length} Students`
    }, [filteredStudents.length])

    if (loading) {
        return <LoadingSpinner />
    }

    return (
        <div className="dashboard-container" id="dashboard">
            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage and explore student information"
                favoriteCount={favoriteStudentIds.length}
            />

            <main>
                <section className="dashboard-stats">
                    <StatBadge label="Total Students" value={studentList.length} />
                    <StatBadge
                        label="Average GPA"
                        value={(
                            studentList.reduce(
                                (total, student) => total + student.gpa,
                                0
                            ) / studentList.length
                        ).toFixed(2)}
                    />
                </section>

                <section className="students-section" id="students">
                    <h2>Our Students</h2>

                    <SearchBar
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />

                    <SortControls
                        sortOption={sortOption}
                        setSortOption={setSortOption}
                    />

                    <div className="student-list">
                        {sortedStudents.length > 0 ? (
                            sortedStudents.map((student) => (
                                <StudentCard
                                    key={student.id}
                                    student={student}
                                    isFavorite={favoriteStudentIds.includes(student.id)}
                                    onFavoriteChange={(isFavorite) =>
                                        updateFavoriteCount(student.id, isFavorite)
                                    }
                                />
                            ))
                        ) : (
                            <p className="no-results">No students found!</p>
                        )}
                    </div>
                </section>
            </main>
        </div>
    )
}
