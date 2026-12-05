
import type React from "react"
import { useEffect, useState } from "react"
import { UserPlus } from "lucide-react"
import { useStudent } from "../context/StudentContext"
import type { Student, Course } from "../types/student"

export default function AddStudentForm() {

    let { studentList, setStudentList } = useStudent()

    let [name, setName] = useState("")
    let [studentId, setStudentId] = useState("")
    let [major, setMajor] = useState("")
    let [gpa, setGpa] = useState("")
    let [courses, setCourses] = useState("")

    let [errors, setErrors] = useState<Record<string, string>>({})
    let [successMessage, setSuccessMessage] = useState("")

    // Hide success notification after 3 seconds
    useEffect(() => {

        if (successMessage === "") {
            return
        }

        let timer = setTimeout(() => {
            setSuccessMessage("")
        }, 3000)

        return () => clearTimeout(timer)

    }, [successMessage])

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {

        event.preventDefault()

        let newErrors: Record<string, string> = {}

        // Validate Full Name
        if (name.trim() === "") {
            newErrors.name = "Full name is required"
        }

        // Validate Student ID
        if (studentId.trim() === "") {
            newErrors.studentId = "Student ID is required"
        } else if (!/^\d+$/.test(studentId.trim())) {
            newErrors.studentId = "Student ID must contain numbers only"
        } else if (
            studentList.some((student) => student.id === studentId.trim())
        ) {
            newErrors.studentId = "This Student ID already exists"
        }

        // Validate Major
        if (major.trim() === "") {
            newErrors.major = "Major is required"
        }

        // Validate GPA
        let numericGpa = Number(gpa)

        if (gpa.trim() === "") {
            newErrors.gpa = "GPA is required"
        } else if (
            !Number.isFinite(numericGpa) ||
            numericGpa < 0 ||
            numericGpa > 4
        ) {
            newErrors.gpa = "GPA must be between 0 and 4"
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            setSuccessMessage("")
            return
        }

        // Convert comma-separated courses into an array
        let courseColors = [
            "#dbeafe",
            "#dcfce7",
            "#fef3c7",
            "#fce7f3",
            "#ede9fe"
        ]

        let courseList: Course[] = courses
            .split(",")
            .map((course) => course.trim())
            .filter((course) => course !== "")
            .map((course, index) => ({
                courseName: course,
                color: courseColors[index % courseColors.length]
            }))

        // Create new student with a cartoon avatar
        let newStudent: Student = {
            name: name.trim(),
            id: studentId.trim(),
            avatar: "https://www.gravatar.com/avatar/?d=mp&s=200",
            gpa: numericGpa,
            major: major.trim(),
            courses: courseList
        }

        // Add new student to global student list
        setStudentList((previousStudents) => [
            ...previousStudents,
            newStudent
        ])

        // Reset form
        setName("")
        setStudentId("")
        setMajor("")
        setGpa("")
        setCourses("")
        setErrors({})

        // Show success notification
        setSuccessMessage("Student added successfully!")
    }

    return (
        <section className="add-student-section">

            <div className="add-student-heading">
                <div>
                    <h2>Add New Student</h2>
                    <p>Enter the student's information below.</p>
                </div>

                <UserPlus size={28} />
            </div>

            {successMessage && (
                <div className="success-message">
                    {successMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="add-student-form">

                <div className="form-grid">

                    <div className="form-group">
                        <label htmlFor="studentName">Full Name</label>

                        <input
                            id="studentName"
                            type="text"
                            placeholder="Enter full name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                        />

                        {errors.name && (
                            <p className="form-error">{errors.name}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="studentId">Student ID</label>

                        <input
                            id="studentId"
                            type="text"
                            placeholder="Example: 2352626"
                            value={studentId}
                            onChange={(event) => setStudentId(event.target.value)}
                        />

                        {errors.studentId && (
                            <p className="form-error">{errors.studentId}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="studentMajor">Major</label>

                        <input
                            id="studentMajor"
                            type="text"
                            placeholder="Example: Computer Science"
                            value={major}
                            onChange={(event) => setMajor(event.target.value)}
                        />

                        {errors.major && (
                            <p className="form-error">{errors.major}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="studentGpa">GPA</label>

                        <input
                            id="studentGpa"
                            type="number"
                            step="0.01"
                            min="0"
                            max="4"
                            placeholder="Example: 3.85"
                            value={gpa}
                            onChange={(event) => setGpa(event.target.value)}
                        />

                        {errors.gpa && (
                            <p className="form-error">{errors.gpa}</p>
                        )}
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="studentCourses">Courses</label>

                        <input
                            id="studentCourses"
                            type="text"
                            placeholder="Example: Data Structures, Database, Web Technologies"
                            value={courses}
                            onChange={(event) => setCourses(event.target.value)}
                        />

                        <p className="form-hint">
                            Separate multiple course names using commas.
                        </p>
                    </div>

                </div>

                <button type="submit" className="add-student-button">
                    <UserPlus size={18} />
                    Add Student
                </button>

            </form>

        </section>
    )
}
