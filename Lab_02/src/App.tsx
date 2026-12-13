import { useEffect, useMemo, useState } from "react"
import StudentCard, { type Student } from "./Components/StudentCard"
import SearchBar from "./Components/SearchBar.js"
import SortControls, { type SortOption } from "./Components/SortControls.js"
import studentImage from "./assets/avator.png"
import "./App.css"
import DashboardHeader from "./Components/DashboardHeader"

const initialStudents: Student[] = [
    {
        name: "Mr. Sam",
        id: "23-99890-1",
        cgpa: 4.0,
        major: "CSE",
        avator: studentImage,
        Completed_Credit: 70
    },
    {
        name: "Mr. Jensen",
        id: "23-9790-1",
        cgpa: 2.25,
        major: "EEE",
        avator: studentImage,
        Completed_Credit: 90
    },
    {
        name: "Mr. Ram Altman",
        id: "23-99866-1",
        cgpa: 3.35,
        major: "ECE",
        avator: studentImage,
        Completed_Credit: 100
    },
    {
        name: "CR7",
        id: "23-9660-1",
        cgpa: 2.78,
        major: "English",
        avator: studentImage,
        Completed_Credit: 70
    }
]

export default function App() {
    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [sortOption, setSortOption] = useState<SortOption>("default")
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set())

    // Simulated API loading
    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setStudents(initialStudents)
            setLoading(false)
        }, 1500)

        return () => window.clearTimeout(timeoutId)
    }, [])

    // Dynamic browser tab title
    useEffect(() => {
        document.title =
            `Dashboard - ${students.length} Students`
    }, [students.length])

    const filteredAndSortedStudents = useMemo(() => {
        const normalizedQuery = searchQuery.toLowerCase().trim()

        const filtered = students.filter((student) =>
            student.name.toLowerCase().includes(normalizedQuery) ||
            student.major.toLowerCase().includes(normalizedQuery)
        )

        const sorted = [...filtered]

        if (sortOption === "name") {
            sorted.sort((first, second) =>
                first.name.localeCompare(second.name)
            )
        }

        if (sortOption === "cgpa") {
            sorted.sort((first, second) =>
                second.cgpa - first.cgpa
            )
        }

        return sorted
    }, [students, searchQuery, sortOption])

    function toggleFavorite(studentId: string) {
        setFavoriteIds((previousIds) => {
            const nextIds = new Set(previousIds)

            if (nextIds.has(studentId)) {
                nextIds.delete(studentId)
            } else {
                nextIds.add(studentId)
            }

            return nextIds
        })
    }

    return (
        <main className="dashboard">
           <DashboardHeader />

            <SearchBar
                value={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <SortControls
                value={sortOption}
                onChange={setSortOption}
            />

            <p className="student-count">
                Showing {filteredAndSortedStudents.length} of {students.length} students
                {" | "}Favorites: {favoriteIds.size}
            </p>

            {loading ? (
                <p className="loading-message">Loading student data...</p>
            ) : (
                <div className="student-grid">
                    {filteredAndSortedStudents.map((student) => (
                        <StudentCard
                            key={student.id}
                            {...student}
                            isFavorite={favoriteIds.has(student.id)}
                            onToggleFavorite={() =>
                                toggleFavorite(student.id)
                            }
                        />
                    ))}
                </div>
            )}
        </main>
    )
}