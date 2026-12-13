



import { useContext } from "react"
import { ThemeContext } from "../ThemeContext"

export default function DashboardHeader() {
    const { theme, toggleTheme } = useContext(ThemeContext)

    return (
        <header className="dashboard-header">
            <h1>Student Dashboard</h1>
            <button type="button" onClick={toggleTheme}>
                Switch to {theme === "light" ? "dark" : "light"} mode
            </button>
        </header>
    )
}