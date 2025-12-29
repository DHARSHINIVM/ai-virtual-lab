import "../styles/component-rack.css";

export default function ComponentRack({ components, onSelect }) {
  return (
    <div className="component-rack">
      <h3>Components</h3>

      {components.map(comp => (
        <div
          key={comp.id}
          className="component-item"
          onClick={() => onSelect(comp)}
          draggable
          onDragStart={() => onSelect(comp)}
        >
          <img src={comp.icon} alt={comp.name} />
          <span>{comp.name}</span>
        </div>
      ))}
    </div>
  );
}
