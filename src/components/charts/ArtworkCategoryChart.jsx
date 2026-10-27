
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function ArtworkCategoryChart({ artworks }) {
  // Count artworks in each category
  const categoryCounts = artworks.reduce((counts, artwork) => {
    const category = artwork.category || 'Unknown'

    counts[category] = (counts[category] || 0) + 1

    return counts
  }, {})

  // Convert the counts into data for Recharts
  const chartData = Object.entries(categoryCounts)
    .map(([category, count]) => ({
      category,
      count,
    }))
    .sort((a, b) => b.count - a.count)

  return (
    <section className="chart-card">
      <h2>Artworks by Category</h2>

      <p className="chart-description">
        Explore the distribution of artwork types
        represented in the museum collection.
      </p>

      {chartData.length === 0 ? (
        <p className="chart-empty">
          No artwork data available to display.
        </p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 0, bottom: 30 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="category"
                tick={{ fontSize: 11 }}
                interval={0}
                angle={-30}
                textAnchor="end"
                height={70}
              />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="count"
                name="Artworks"
                fill="#8b5cf6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default ArtworkCategoryChart
