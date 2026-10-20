function StatCard({
  title,
  value,
  icon,
  description,
  color = 'purple'
}) {

  // Format the statistic value
  const formattedValue =
    typeof value === 'number'
      ? value.toLocaleString()
      : '—'

  return (
    <article className={`stat-card stat-card-${color}`}>

      {/* Card heading */}
      <div className="stat-card-header">

        <span
          className="stat-icon"
          aria-hidden="true"
        >
          {icon}
        </span>

        <h3>{title}</h3>

      </div>

      {/* Main statistic */}
      <p className="stat-value">
        {formattedValue}
      </p>

      {/* Statistic description */}
      <p className="stat-description">
        {description}
      </p>

    </article>
  )
}

export default StatCard

