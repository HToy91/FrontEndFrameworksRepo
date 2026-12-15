import ResourceCard from "./ResourceCard.jsx";

export default function ResourceList({ resources, onSave }) {
    return (
        <>
            <div className="results-heading">
                <h2>Available Resources</h2>
                <p>{resources.length} results</p>
            </div>

            <section
                className="resource-grid"
                aria-label="Available resources"
            >
                {resources.map((resource) => (
                    <ResourceCard
                        key={resource.id}
                        resource={resource}
                        onSave={onSave}
                    />
                ))}
            </section>

            {resources.length === 0 && (
                <p className="empty-state">
                    No resources match the current search.
                </p>
            )}
        </>
    );
}