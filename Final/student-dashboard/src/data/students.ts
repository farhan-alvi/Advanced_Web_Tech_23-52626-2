
import type { Student } from "../types/student"

const stu1: Student = {
    name: "Sarah Ahmed",
    id: "23-52626-1",
    avatar: "https://i.pravatar.cc/150?img=47",
    gpa: 3.92,
    major: "Computer Science",
    courses: [
        { courseName: "Web Technologies", color: "#dbeafe" },
        { courseName: "Data Structures", color: "#dcfce7" },
        { courseName: "Database Systems", color: "#fef3c7" }
    ]
}

const stu2: Student = {
    name: "Rahim Hasan",
    id: "23-52626-2",
    avatar: "https://i.pravatar.cc/150?img=12",
    gpa: 3.75,
    major: "Software Engineering",
    courses: [
        { courseName: "Web Technologies", color: "#dbeafe" },
        { courseName: "Software Design", color: "#fce7f3" }
    ]
}

const stu3: Student = {
    name: "Nusrat Jahan",
    id: "23-52626-3",
    avatar: "https://i.pravatar.cc/150?img=44",
    gpa: 3.88,
    major: "Computer Science",
    courses: [
        { courseName: "Artificial Intelligence", color: "#ede9fe" },
        { courseName: "Data Structures", color: "#dcfce7" }
    ]
}

const stu4: Student = {
    name: "Tanvir Hossain",
    id: "23-52626-4",
    avatar: "https://i.pravatar.cc/150?img=33",
    gpa: 3.61,
    major: "Information Technology",
    courses: [
        { courseName: "Database Systems", color: "#fef3c7" },
        { courseName: "Networking", color: "#cffafe" }
    ]
}

export const students: Student[] = [
    stu1,
    stu2,
    stu3,
    stu4
]
