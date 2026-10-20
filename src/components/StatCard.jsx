
function StatCard({ title, value, icon, description, color }) {
  return (
    <div className={`stat-card stat-card-${color}`}>

        <div className="stat-card-header">

            <span className="stat-icon" aria-hidden="true">
            {icon}
            </span>

            <h3>{title}</h3>

        </div>

        <p className="stat-value">
            {value === null ? "—" : value.toLocaleString()}
            </p>

        <p className="stat-description">
            {description}
        </p>

    </div>
  )
}

export default StatCard
