export default function SearchPanel({
                                        searchTerm,
                                        onSearchChange,
                                        selectedLevel,
                                        onLevelChange
                                    }) {
    return (
        <section
            className="search-panel"
            aria-labelledby="search-heading"
        >
            <h2 id="search-heading">Find a Resource</h2>

            <label htmlFor="resource-search">
                Search by title, category, or description
            </label>

            <input
                id="resource-search"
                type="search"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Try: state"
            />

            <label htmlFor="resource-level">
                Difficulty Level
            </label>

            <select
                id="resource-level"
                value={selectedLevel}
                onChange={(event) => onLevelChange(event.target.value)}
            >
                <option value="All">All Levels</option>
                <option value="Foundation">Foundation</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>
        </section>
    );
}