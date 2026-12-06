import StudentCard, { type Student } from "./Components/StudentCard"
const studentImage = "/avator.png"

const std1: Student = {
    name: "Mr. Sam",
    id: "23-99890-1",
    cgpa: 4.00,
    major: "CSE",
    avator: studentImage,
    Completed_Credit: 70
}

const std2: Student =
{
    name: "Mr. Jensen",
    id: "23-9790-1",
    cgpa: 2.25,
    major : "EEE",
    avator: studentImage,
    
    Completed_Credit: 90
}

const std3: Student =
{
    name: "Mr. Ram Altman",
    id: "23-99866-1",
    cgpa: 3.35,
    major : "ECE",
    avator: studentImage,
    
    Completed_Credit: 100
}

const std4: Student =
{
    name: "CR7",
    id: "23-9660-1",
    cgpa: 2.78,
    major : "English",
    avator: studentImage,
    
    Completed_Credit: 70
}

export default function App() {
    return (
        <div><h1>Student Dashboard </h1>
        <div className="student-grid">
            <StudentCard {...std1} />
            <StudentCard {...std2} />
            <StudentCard {...std3} />
            <StudentCard {...std4} />
        </div>
        </div>

    )
}
