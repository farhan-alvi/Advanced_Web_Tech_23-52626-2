
import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode, Dispatch, SetStateAction } from "react"
import type { Student } from "../types/student"
import { students } from "../data/students"

type SortOption = "default" | "name" | "gpa"

type StudentContextType = {
    studentList: Student[],
    setStudentList: Dispatch<SetStateAction<Student[]>>,
    loading: boolean,
    searchQuery: string,
    setSearchQuery: Dispatch<SetStateAction<string>>,
    sortOption: SortOption,
    setSortOption: Dispatch<SetStateAction<SortOption>>,
    favoriteStudentIds: string[],
    setFavoriteStudentIds: Dispatch<SetStateAction<string[]>>,
    toggleFavorite: (studentId: string) => void
}

export const StudentContext = createContext<StudentContextType | undefined>(undefined)

type StudentProviderProps = {
    children: ReactNode
}

export function StudentProvider({ children }: StudentProviderProps) {

    let [studentList, setStudentList] = useState<Student[]>([])
    let [loading, setLoading] = useState(true)

    let [searchQuery, setSearchQuery] = useState("")
    let [sortOption, setSortOption] = useState<SortOption>("default")
    let [favoriteStudentIds, setFavoriteStudentIds] = useState<string[]>([])

    // Load students from localStorage or simulate API fetching
    useEffect(() => {

        let savedStudents = null

        try {
            savedStudents = localStorage.getItem("studentList")
        } catch (error) {
            console.error("Could not access localStorage:", error)
        }

        if (savedStudents !== null) {

            try {
                let parsedStudents = JSON.parse(savedStudents)

                if (Array.isArray(parsedStudents)) {
                    setStudentList(parsedStudents)
                    setLoading(false)
                    return
                }

            } catch (error) {
                console.error("Could not read saved students:", error)
            }

            // Remove invalid saved data
            try {
                localStorage.removeItem("studentList")
            } catch (error) {
                console.error("Could not remove invalid saved data:", error)
            }
        }

        // First visit: simulate API fetching
        let timer = setTimeout(() => {
            setStudentList(students)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)

    }, [])

    // Save student list whenever it changes
    useEffect(() => {

        if (loading) {
            return
        }

        try {
            localStorage.setItem("studentList", JSON.stringify(studentList))
        } catch (error) {
            console.error("Could not save students:", error)
        }

    }, [studentList, loading])

    // Toggle Favorite Student
    function toggleFavorite(studentId: string) {

        setFavoriteStudentIds((previousIds) => {

            if (previousIds.includes(studentId)) {
                return previousIds.filter((id) => id !== studentId)
            }

            return [...previousIds, studentId]
        })
    }

    return (
        <StudentContext.Provider
            value={{
                studentList,
                setStudentList,
                loading,
                searchQuery,
                setSearchQuery,
                sortOption,
                setSortOption,
                favoriteStudentIds,
                setFavoriteStudentIds,
                toggleFavorite
            }}
        >
            {children}
        </StudentContext.Provider>
    )
}

// Custom Hook
export function useStudent() {

    let context = useContext(StudentContext)

    if (context === undefined) {
        throw new Error("useStudent must be used inside StudentProvider")
    }

    return context
}
