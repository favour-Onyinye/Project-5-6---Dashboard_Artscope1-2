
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

function CollectionInsights({ artworks }) {
  if (!artworks.length) {
    return (
      <section className="insights-section">
        <h2>Collection Insights</h2>
        <p>No artwork data available for analysis.</p>
      </section>
    )
  }

  // Count artwork categories
  const categoryCounts = {}

  artworks.forEach((artwork) => {
    const category = artwork.category || 'Unknown'
    categoryCounts[category] =
      (categoryCounts[category] || 0) + 1
  })

  const topCategory = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])[0]

  // Count distinct known artists
  const uniqueArtists = new Set(
    artworks
      .map((artwork) => artwork.artist?.trim())
      .filter((artist) =>
        artist &&
        artist.toLowerCase() !== 'unknown artist'
      )
      .map((artist) => artist.toLowerCase())
  ).size

  // Count artwork centuries
  const centuryCounts = {}

  artworks.forEach((artwork) => {
    const match = artwork.date?.match(
      /\b(1[0-9]{3}|20[0-9]{2})\b/
    )

    if (!match) return

    const year = Number(match[0])
    const century = Math.ceil(year / 100)

    centuryCounts[century] =
      (centuryCounts[century] || 0) + 1
  })

  const topCentury = Object.entries(centuryCounts)
    .sort((a, b) => b[1] - a[1])[0]

  const knownCategories = Object.keys(categoryCounts)
    .filter((category) => category !== 'Unknown')

  return (
    <section
      className="insights-section"
      aria-labelledby="insights-title"
    >
      <div className="insights-heading">
        <h2 id="insights-title">💡 Collection Insights</h2>
        <p>
          Explore interesting patterns within the
          artworks currently loaded in ArtScope.
        </p>
      </div>

      <div className="insights-grid">
        <article className="insight-card">
          <span className="insight-icon">🎨</span>
          <h3>Most Common Category</h3>
          <p className="insight-value">
            {topCategory?.[0] || 'Unknown'}
          </p>
          <p className="insight-description">
            {topCategory?.[1] || 0} of {artworks.length} artworks
          </p>
        </article>

        <article className="insight-card">
          <span className="insight-icon">📅</span>
          <h3>Most Represented Century</h3>
          <p className="insight-value">
            {topCentury
              ? `${formatCentury(Number(topCentury[0]))} century`
              : 'Unavailable'}
          </p>
          <p className="insight-description">
            {topCentury?.[1] || 0} artworks with known dates
          </p>
        </article>

        <article className="insight-card">
          <span className="insight-icon">👩‍🎨</span>
          <h3>Artist Diversity</h3>
          <p className="insight-value">
            {uniqueArtists} artists
          </p>
          <p className="insight-description">
            Unique identified artist names
          </p>
        </article>

        <article className="insight-card">
          <span className="insight-icon">🖼️</span>
          <h3>Artwork Categories</h3>
          <p className="insight-value">
            {knownCategories.length} types
          </p>
          <p className="insight-description">
            Distinct known classifications
          </p>
        </article>
      </div>
    </section>
  )
}

export default CollectionInsights
