import PropTypes from "prop-types"
import type { Student } from "../types/student"
import CourseTag from "./CourseTag"

type StudentCardProps = {
    student: Student
}

export default function StudentCard({ student }: StudentCardProps) {

    return (
        <div className="student-card">

            <div className="student-info">

                <img src={student.avatar} alt={student.name} className="student-avatar"/>

                <div>
                    <h3>{student.name}</h3>
                    <p>Student ID: {student.id}</p>
                    <p>Major: {student.major}</p>
                    <p>CGPA: {student.gpa}</p>
                </div>

            </div>

            <div className="student-courses">
                <h4>Enrolled Courses</h4>

                <div className="course-list">
                    {student.courses.map((course, index) => (
                        <CourseTag
                            key={index}
                            courseName={course.courseName}
                            color={course.color}
                        />
                    ))}
                </div>
            </div>

        </div>
    )
}

(StudentCard as any).propTypes = {
    student: PropTypes.object.isRequired
}