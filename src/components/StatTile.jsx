export default function StatTile({ label, value, unit }) {
  return (
    <div className="stat">
      <p className="stat-label">{label}</p>
      <p className="stat-value">
        {value.toLocaleString()}
        <span>{unit}</span>
      </p>
    </div>
  )
}
