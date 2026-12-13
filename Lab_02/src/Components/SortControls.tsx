



export type SortOption = "default" | "name" | "cgpa"

type SortControlsProps = {
    value: SortOption
    onChange: (value: SortOption) => void
}

export default function SortControls(props: SortControlsProps) {
    return (
        <div className="sort-controls">
            <span>Sort by:</span>

            <button
                type="button"
                className={props.value === "default" ? "active" : ""}
                onClick={() => props.onChange("default")}
            >
                Default
            </button>

            <button
                type="button"
                className={props.value === "name" ? "active" : ""}
                onClick={() => props.onChange("name")}
            >
                Name A-Z
            </button>

            <button
                type="button"
                className={props.value === "cgpa" ? "active" : ""}
                onClick={() => props.onChange("cgpa")}
            >
                GPA High to Low
            </button>
        </div>
    )
}