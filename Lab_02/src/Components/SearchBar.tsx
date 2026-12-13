

type SearchBarProps = {
    value: string
    onSearchChange: (value: string) => void
}

export default function SearchBar(props: SearchBarProps) {
    return (
        <div className="search-bar">
            <label htmlFor="student-search">Search students</label>
            <input
                id="student-search"
                type="search"
                value={props.value}
                placeholder="Search by name or major..."
                onChange={(event) =>
                    props.onSearchChange(event.target.value)
                }
            />
        </div>
    )
}