import { useNavigate } from "react-router-dom";

export default function StorageCard({
  id,
  icon,
  name,
  location,
  count,
  color,
}) {
  const navigate = useNavigate();

  return (
    <button
      className={`storage-card storage-card-${color}`}
      onClick={() => navigate(`/storage/${id}`)}
    >
      <div className="storage-card-top">
        <div className="storage-icon">
          {icon}
        </div>

        <span className="storage-arrow">
          →
        </span>
      </div>

      <div className="storage-info">
        <h3>{name}</h3>

        <p>
          📍 {location}
        </p>
      </div>

      <div className="storage-count">
        <strong>{count}</strong>
        <span>items</span>
      </div>
    </button>
  );
}
