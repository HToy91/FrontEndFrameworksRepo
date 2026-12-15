export default function SavedSummary({ savedResources, onRemove }) {
  return (
    <aside className="saved-summary" aria-labelledby="saved-heading">
      <h2 id="saved-heading">Saved Resources</h2>
      <p>{savedResources.length} saved</p>
      {savedResources.length === 0 ? (
        <p>No resources have been saved.</p>
      ) : (
        <ul>
          {savedResources.map((resource) => (
              <li key={resource.id}>
                  <span>{resource.title}</span>

                  <button
                      type="button"
                      className="remove-button"
                      aria-label={`Remove ${resource.title}`}
                      onClick={() => onRemove(resource)}
                  >
                      Remove
                  </button>
              </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
