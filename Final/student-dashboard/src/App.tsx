
import { useEffect } from "react"
import DashboardHeader from "./components/DashboardHeader"
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import LoadingSpinner from "./components/LoadingSpinner"
import SearchBar from "./components/SearchBar"
import SortControls from "./components/SortControls"
import AddStudentForm from "./components/AddStudentForm"
import { useStudent } from "./context/StudentContext"
import "./App.css"

export default function App() {

    let {
        studentList,
        loading,
        searchQuery,
        sortOption
    } = useStudent()

    // Search Students
    let filteredStudents = studentList.filter((student) => {
        return (
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.major.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })

    // Sort Students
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

    // Update Browser Tab Title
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
            />

            <main>

                <section className="dashboard-stats">

                    <StatBadge
                        label="Total Students"
                        value={studentList.length}
                    />

                    <StatBadge
                        label="Average GPA"
                        value={
                            studentList.length > 0
                                ? (
                                    studentList.reduce(
                                        (total, student) => total + student.gpa,
                                        0
                                    ) / studentList.length
                                ).toFixed(2)
                                : "0.00"
                        }
                    />

                </section>

                <AddStudentForm />

                <section className="students-section" id="students">

                    <h2>Search Students</h2>

                    <SearchBar />

                    <SortControls />

                    <h2 className="student-list-heading">
                        Our Students
                    </h2>

                    <div className="student-list">

                        {sortedStudents.length > 0 ? (
                            sortedStudents.map((student) => (
                                <StudentCard
                                    key={student.id}
                                    student={student}
                                />
                            ))
                        ) : (
                            <p className="no-results">
                                No students found!
                            </p>
                        )}

                    </div>

                </section>

{/* About Section */}

<section className="about-section" id="about">

    <h2>About Student Dashboard</h2>

    <p>
        Student Dashboard is a simple and interactive platform
        designed to manage and explore student information.
        It allows users to view student profiles, search and sort
        students, manage favorites, and add or remove student records.
    </p>

    <p>
        This application is developed using React, TypeScript,
        Context API, and CSS as part of the Advanced Web Technologies
        Lab project.
    </p>

</section>



            </main>


<footer className="dashboard-footer">
    <p>
        © {new Date().getFullYear()} Student Dashboard. All rights reserved.
    </p>

    <p>
        Developed as part of Advanced Web Technologies Lab
    </p>
</footer>


        </div>
    )
}
