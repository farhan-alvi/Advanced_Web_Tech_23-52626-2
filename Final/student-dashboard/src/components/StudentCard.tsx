
import { useEffect, useState } from "react"
import PropTypes from "prop-types"
import { Heart } from "lucide-react"
import type { Student } from "../types/student"
import CourseTag from "./CourseTag"

type StudentCardProps = {
    student: Student,
    isFavorite: boolean,
    onFavoriteChange: (isFavorite: boolean) => void
}

export default function StudentCard({ student, isFavorite: favoriteFromApp, onFavoriteChange }: StudentCardProps) {

    let [isFavorite, setIsFavorite] = useState(favoriteFromApp)

    useEffect(() => {
        setIsFavorite(favoriteFromApp)
    }, [favoriteFromApp])

    function toggleFavorite() {

        let newFavoriteStatus = !isFavorite

        setIsFavorite(newFavoriteStatus)
        onFavoriteChange(newFavoriteStatus)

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

                <button
    className={isFavorite ? "favorite-button active" : "favorite-button"}
    onClick={toggleFavorite}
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
    student: PropTypes.object.isRequired,
    isFavorite: PropTypes.bool.isRequired,
    onFavoriteChange: PropTypes.func.isRequired
}
