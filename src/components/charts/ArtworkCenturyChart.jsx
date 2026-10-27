
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Extract a usable year from a museum date.
// Prefer the first explicit 4-digit year.
// Dates that cannot be reliably parsed are excluded.
function extractYear(date) {
  if (typeof date !== 'string') return null

  const match = date.match(/\b(1[0-9]{3}|20[0-9]{2})\b/)

  return match ? Number(match[0]) : null
}

function getCentury(year) {
  return Math.ceil(year / 100)
}

function formatCentury(century) {
  const suffix =
    century % 100 >= 11 && century % 100 <= 13
      ? 'th'
      : century % 10 === 1
        ? 'st'
        : century % 10 === 2
          ? 'nd'
          : century % 10 === 3
            ? 'rd'
            : 'th'

  return `${century}${suffix}`
}

function ArtworkCenturyChart({ artworks }) {
  const centuryCounts = artworks.reduce((counts, artwork) => {
    const year = extractYear(artwork.date)

    if (year === null) return counts

    const century = getCentury(year)

    counts[century] = (counts[century] || 0) + 1

    return counts
  }, {})

  const chartData = Object.entries(centuryCounts)
    .map(([century, count]) => ({
      centuryNumber: Number(century),
      century: formatCentury(Number(century)),
      count,
    }))
    .sort((a, b) => a.centuryNumber - b.centuryNumber)

  return (
    <section className="chart-card">
      <h2>Artworks by Century</h2>

      <p className="chart-description">
        Explore when artworks in the loaded museum
        collection were created.
      </p>

      {chartData.length === 0 ? (
        <p className="chart-empty">
          No valid artwork dates available.
        </p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 15,
                right: 25,
                left: 0,
                bottom: 15,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="century"
                tick={{ fontSize: 12 }}
              />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="count"
                name="Artworks"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default ArtworkCenturyChart

