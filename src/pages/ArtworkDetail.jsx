
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import '../App.css'

function ArtworkDetail() {
  const { id } = useParams()

  const [artwork, setArtwork] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchArtworkDetails() {
      setLoading(true)
      setError(null)
      setArtwork(null)
      setImageFailed(false)

      try {
        // Uses the Vite proxy configured in Step 5.
        const response = await fetch(
          `/museum-api/api/v1/artworks/${id}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error(
            `Failed to load artwork: ${response.status}`
          )
        }

        const result = await response.json()

        if (!result.data) {
          throw new Error('Artwork data is missing')
        }

        if (!controller.signal.aborted) {
          setArtwork(result.data)
        }
      } catch (err) {
        if (!controller.signal.aborted) {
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

  const imageUrl = artwork?.image_id
    ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
    : null

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <span className="header-label">ARTSCOPE</span>
          <h1>Artwork Details</h1>
          <p>Explore the story behind the artwork</p>
        </div>
      </header>

      <main className="artwork-detail-page">
        <Link to="/" className="back-link">
          ← Back to Dashboard
        </Link>

        {loading && (
          <p className="status-message" role="status">
            Loading artwork details...
          </p>
        )}

        {error && (
          <div className="error-message" role="alert">
            <p>Unable to load artwork details.</p>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && artwork && (
          <article className="detail-card">
            <div className="detail-image-container">
              {imageUrl && !imageFailed ? (
                <img
                  src={imageUrl}
                  alt={artwork.title || 'Artwork'}
                  className="detail-image"
                  onError={() => setImageFailed(true)}
                />
              ) : artwork.thumbnail?.lqip ? (
                <img
                  src={artwork.thumbnail.lqip}
                  alt={artwork.title || 'Artwork preview'}
                  className="detail-image"
                />
              ) : (
                <div className="no-image">
                  🖼️ Image unavailable
                </div>
              )}
            </div>

            <div className="detail-content">
              <h2>{artwork.title || 'Untitled'}</h2>

              <p className="detail-artist">
                {artwork.artist_title || 'Unknown Artist'}
              </p>

              <div className="detail-grid">
                <div>
                  <h3>Date</h3>
                  <p>{artwork.date_display || 'Unknown'}</p>
                </div>

                <div>
                  <h3>Classification</h3>
                  <p>
                    {artwork.artwork_type_title || 'Unknown'}
                  </p>
                </div>

                <div>
                  <h3>Medium</h3>
                  <p>{artwork.medium_display || 'Unknown'}</p>
                </div>

                <div>
                  <h3>Dimensions</h3>
                  <p>{artwork.dimensions || 'Not available'}</p>
                </div>

                <div>
                  <h3>Place of Origin</h3>
                  <p>{artwork.place_of_origin || 'Unknown'}</p>
                </div>

                <div>
                  <h3>Department</h3>
                  <p>{artwork.department_title || 'Unknown'}</p>
                </div>

                <div>
                  <h3>Credit Line</h3>
                  <p>{artwork.credit_line || 'Not available'}</p>
                </div>

                <div>
                  <h3>Artwork ID</h3>
                  <p>{artwork.id}</p>
                </div>
              </div>

              
              <section className="detail-description">
                <h3>About This Artwork</h3>

                {artwork.description ? (
                  <p>
                    {artwork.description
                      .replace(/<[^>]*>/g, ' ')
                      .replace(/\s+/g, ' ')
                      .trim()}
                  </p>
                ) : (
                  <p>
                    A detailed description is not available
                    for this artwork in the museum database.
                  </p>
                )}
              </section>


              <div>
                <h3>Artist Nationality</h3>
                <p>
                  {artwork.artist_nationality || 'Not available'}
                </p>
              </div>

              <div>
                <h3>Artwork Status</h3>
                <p>
                  {artwork.is_on_view
                    ? 'Currently on view'
                    : 'Not listed as on view'}
                </p>
              </div>

              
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

export default ArtworkDetail


