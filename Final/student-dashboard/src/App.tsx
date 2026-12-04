import { useEffect, useState } from "react"
import DashboardHeader from "./components/DashboardHeader"
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import LoadingSpinner from "./components/LoadingSpinner"
import { students } from "./data/students"
import type { Student } from "./types/student"

export default function App() {

    let [studentList, setStudentList] = useState<Student[]>([])
    let [loading, setLoading] = useState(true)

    useEffect(() => {

        function fetchStudents() {

            setTimeout(() => {
                setStudentList(students)
                setLoading(false)
            }, 1500)

        }

        fetchStudents()

    }, [])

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

                    <div className="student-list">

                        {studentList.map((student) => (
                            <StudentCard
                                key={student.id}
                                student={student}
                            />
                        ))}

                    </div>

                </section>

            </main>

        </div>
    )
}