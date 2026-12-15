export default function ResourceCard({ resource, onSave }) {
  return (
    <article className="resource-card">
      <p className="resource-category">{resource.category}</p>

      <h3>{resource.title}</h3>

      <p>{resource.description}</p>

      <p><strong>Level:</strong> {resource.level}</p>

      <button type="button" onClick={() => onSave(resource)}>
        Save Resource
      </button>
    </article>
  );
}
