

import "./StudentCard.css"
export type Student = {
    name: string
    id: string
    cgpa: number
    Completed_Credit: number 
    major: string
    avator: string
}

export default function StudentCard(props: Student) {
    return (

        
        <div className="student-card">
            <img className="student-avator" src={props.avator} />
            <h2>{props.name}</h2>
            <p className="student-id">ID: {props.id}</p>
            <div className="student-stats">  
            <p className="student-cgpa">CGPA: {props.cgpa}</p>
            <p className="completed-credit">Completed_Credit:{props.Completed_Credit}</p>
            </div>
            <p>Major: {props.major}</p>
        </div>
    )
}

