import DashboardHeader from "./components/DashboardHeader"
import StudentCard from "./components/StudentCard"
import StatBadge from "./components/StatBadge"
import { students } from "./data/students"

export default function App() {

    return (
        <div className="dashboard-container" id="dashboard"> <DashboardHeader title="Student Dashboard" tagline="Manage and explore student information"/>

            <main>

                <section className="dashboard-stats">

                    <StatBadge
                        label="Total Students"
                        value={students.length}
                    />

                    <StatBadge
                        label="Average GPA"
                        value={(
                            students.reduce((total, student) => total + student.gpa, 0) /
                            students.length
                        ).toFixed(2)}
                    />

                </section>

                <section className="students-section" id="students">

                    <h2>Our Students</h2>

                    <div className="student-list">
                        {students.map((student) => (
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