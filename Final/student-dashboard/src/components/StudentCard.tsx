
import PropTypes from "prop-types"
import { Heart, Trash2 } from "lucide-react"
import type { Student } from "../types/student"
import CourseTag from "./CourseTag"
import { useStudent } from "../context/StudentContext"

type StudentCardProps = {
    student: Student
}

export default function StudentCard({ student }: StudentCardProps) {

    let {
        favoriteStudentIds,
        toggleFavorite,
        setStudentList,
        setFavoriteStudentIds
    } = useStudent()

    let isFavorite = favoriteStudentIds.includes(student.id)

    function handleFavorite() {
        toggleFavorite(student.id)
    }

    function handleRemove() {

        let confirmRemove = window.confirm(
            `Are you sure you want to remove ${student.name}?`
        )

        if (confirmRemove) {

            setStudentList((previousStudents) =>
                previousStudents.filter(
                    (existingStudent) => existingStudent.id !== student.id
                )
            )

            setFavoriteStudentIds((previousIds) =>
                previousIds.filter((id) => id !== student.id)
            )
        }
    }

    return (
        <div className="student-card">

            <div className="student-info">

                <img
                    src={student.avatar}
                    alt={student.name}
                    className="student-avatar"
                />

                <div className="student-details">
                    <h3>{student.name}</h3>
                    <p>Student ID: {student.id}</p>
                    <p>Major: {student.major}</p>
                    <p>CGPA: {student.gpa}</p>
                </div>

                <div className="student-card-actions">

                    <button
                        className={isFavorite ? "favorite-button active" : "favorite-button"}
                        onClick={handleFavorite}
                        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    >
                        <Heart
                            size={24}
                            strokeWidth={2.2}
                            color="#e11d48"
                            fill={isFavorite ? "#e11d48" : "none"}
                        />
                    </button>

                    <button
                        className="remove-student-button"
                        onClick={handleRemove}
                        aria-label={`Remove ${student.name}`}
                        title="Remove student"
                    >
                        <Trash2 size={19} />
                    </button>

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
