
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import '../App.css'

function ArtworkDetail() {
  // Get the artwork ID from the URL
  const { id } = useParams()

  // State
  const [artwork, setArtwork] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch artwork details
  useEffect(() => {
    const controller = new AbortController()

    async function fetchArtworkDetails() {
      setLoading(true)
      setError(null)
      setArtwork(null)

      try {
        let selectedArtwork

        // First attempt: live museum API
        try {
          const response = await fetch(
            `/museum-api/api/v1/artworks/${encodeURIComponent(id)}`,
            { signal: controller.signal }
          )

          if (!response.ok) {
            throw new Error(
              `Museum API returned status ${response.status}`
            )
          }

          const result = await response.json()

          if (
            !result.data ||
            String(result.data.id) !== String(id)
          ) {
            throw new Error('Invalid artwork details received')
          }

          selectedArtwork = result.data
        } catch (apiError) {
          if (controller.signal.aborted) return

          console.warn(
            'Museum API unavailable. Loading cached details.',
            apiError
          )

          // Second attempt: local JSON snapshot
          const fallbackResponse = await fetch(
            '/artworks-fallback.json',
            { signal: controller.signal }
          )

          if (!fallbackResponse.ok) {
            throw new Error(
              'Unable to load cached artwork details',
              { cause: apiError }
            )
          }

          const fallback = await fallbackResponse.json()

          if (!Array.isArray(fallback.data)) {
            throw new Error(
              'Invalid cached artwork dataset',
              { cause: apiError }
            )
          }

          selectedArtwork = fallback.data.find(
            (item) => String(item.id) === String(id)
          )

          if (!selectedArtwork) {
            throw new Error(
              'Artwork not found in cached collection',
              { cause: apiError }
            )
          }
        }

        if (!controller.signal.aborted) {
          setArtwork(selectedArtwork)
        }
      } catch (err) {
        if (!controller.signal.aborted && err.name !== 'AbortError') {
          console.error('Artwork detail error:', err)
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchArtworkDetails()

    return () => controller.abort()
  }, [id])

  // Build a list of possible image sources
  const imageSources = artwork
    ? [
        `/artwork-images/${artwork.id}.jpg`,
        artwork.image_id
          ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
          : null,
        artwork.thumbnail?.lqip || null
      ].filter(Boolean)
    : []

  // Reset the image when another artwork is selected.
  const imageKey = artwork?.id ?? id

  const cleanDescription =
    typeof artwork?.description === 'string'
      ? artwork.description
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      : ''

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <span className="header-label">
            ARTSCOPE
          </span>

          <h1>Artwork Details</h1>

          <p>Explore the story behind the artwork.</p>
        </div>
      </header>

      <main className="artwork-detail-page">
        <Link to="/" className="back-link">
          ← Back to Dashboard
        </Link>

        {/* Loading */}
        {loading && (
          <p className="status-message" role="status">
            Loading artwork details...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="error-message" role="alert">
            <h2>Unable to load artwork details</h2>
            <p>{error}</p>
          </div>
        )}

        {/* Artwork details */}
        {!loading && !error && artwork && (
          <article className="detail-card">
            {/* Artwork image */}
            <div className="detail-image-container">
              <ArtworkDetailImage
                key={imageKey}
                sources={imageSources}
                title={artwork.title || 'Artwork'}
              />
            </div>

            {/* Artwork information */}
            <div className="detail-content">
              <h2>{artwork.title || 'Untitled Artwork'}</h2>

              <p className="detail-artist">
                {artwork.artist_title || 'Unknown Artist'}
              </p>

              <div className="detail-grid">
                <div>
                  <h3>Date</h3>
                  <p>{artwork.date_display || 'Unknown Date'}</p>
                </div>

                <div>
                  <h3>Classification</h3>
                  <p>
                    {artwork.artwork_type_title || 'Unknown'}
                  </p>
                </div>

                <div>
                  <h3>Medium</h3>
                  <p>
                    {artwork.medium_display || 'Not available'}
                  </p>
                </div>

                <div>
                  <h3>Dimensions</h3>
                  <p>{artwork.dimensions || 'Not available'}</p>
                </div>

                <div>
                  <h3>Place of Origin</h3>
                  <p>
                    {artwork.place_of_origin || 'Unknown'}
                  </p>
                </div>

                <div>
                  <h3>Department</h3>
                  <p>
                    {artwork.department_title || 'Unknown'}
                  </p>
                </div>

                <div>
                  <h3>Credit Line</h3>
                  <p>
                    {artwork.credit_line || 'Not available'}
                  </p>
                </div>

                <div>
                  <h3>Artwork ID</h3>
                  <p>{artwork.id}</p>
                </div>

                <div>
                  <h3>Artist Nationality</h3>
                  <p>
                    {artwork.artist_nationality || 'Not available'}
                  </p>
                </div>

                <div>
                  <h3>Artwork Status</h3>
                  <p>
                    {artwork.is_on_view === true
                      ? 'Currently on view'
                      : 'Not listed as on view'}
                  </p>
                </div>
              </div>

              {/* Description */}
              <section className="detail-description">
                <h3>About This Artwork</h3>
                <p>
                  {cleanDescription ||
                    'A detailed description is not available for this artwork in the museum database.'}
                </p>
              </section>

              {/* Museum link */}
              <div className="detail-source-section">
                <p className="detail-source">
                  Collection: Art Institute of Chicago
                </p>

                <a
                  href={`https://www.artic.edu/artworks/${artwork.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="museum-link"
                >
                  View Artwork at the Museum ↗
                </a>
              </div>
            </div>
          </article>
        )}
      </main>
    </div>
  )
}

// Image component with automatic fallback
function ArtworkDetailImage({ sources, title }) {
  const [index, setIndex] = useState(0)

  const currentSource = sources[index]

  if (!currentSource) {
    return (
      <div
        className="no-image"
        role="img"
        aria-label={`Image unavailable for ${title}`}
      >
        <span aria-hidden="true">🖼️</span>
        <span>No Image Available</span>
      </div>
    )
  }

  return (
    <img
      src={currentSource}
      alt={title}
      className="detail-image"
      onError={() => setIndex((previous) => previous + 1)}
    />
  )
}

export default ArtworkDetail




