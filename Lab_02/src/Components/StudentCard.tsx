

import "./StudentCard.css"

export type Student = {
    name: string
    id: string
    cgpa: number
    Completed_Credit: number
    major: string
    avator: string
}

type StudentCardProps = Student & {
    isFavorite: boolean
    onToggleFavorite: () => void
}

export default function StudentCard(props: StudentCardProps) {
    return (
        <article className="student-card">
            <img
                className="student-avator"
                src={props.avator}
                alt={props.name}
            />

            <h2>{props.name}</h2>
            <p className="student-id">ID: {props.id}</p>

            <div className="student-stats">
                <p className="student-cgpa">CGPA: {props.cgpa}</p>
                <p className="completed-credit">
                    Completed Credit: {props.Completed_Credit}
                </p>
            </div>

            <p>Major: {props.major}</p>

            <button
                type="button"
                className="favorite-button"
                onClick={props.onToggleFavorite}
                aria-pressed={props.isFavorite}
            >
                {props.isFavorite ? "★ Favorite" : "☆ Add to favorites"}
            </button>
        </article>
    )
}

