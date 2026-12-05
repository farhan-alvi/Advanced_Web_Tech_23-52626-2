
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

    // Simulated API Fetching
    useEffect(() => {

        let timer = setTimeout(() => {
            setStudentList(students)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)

    }, [])

    // Toggle Favorite Student
    function toggleFavorite(studentId: string) {

        if (favoriteStudentIds.includes(studentId)) {

            setFavoriteStudentIds(
                favoriteStudentIds.filter((id) => id !== studentId)
            )

        } else {

            setFavoriteStudentIds([...favoriteStudentIds, studentId])

        }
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
