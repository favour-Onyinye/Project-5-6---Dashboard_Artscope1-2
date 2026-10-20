import { useState } from 'react'

// Reusable component for artwork images
function ArtworkImage({ imageUrl, title }) {
  const [imageError, setImageError] = useState(false)

  // Display a fallback when an image is unavailable
  if (!imageUrl || imageError) {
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
      src={imageUrl}
      alt={title}
      className="artwork-image"
      loading="lazy"
      onError={() => setImageError(true)}
    />
  )
}

// Main artwork list component
function ArtworkList({
  artworks,
  totalArtworks,
  onResetFilters
}) {
  return (
    <section className="artwork-list" aria-labelledby="artwork-list-title">

      <div className="artwork-list-header">
        <div>
          <h2 id="artwork-list-title">Explore Artworks</h2>

          <p className="results-count" aria-live="polite">
            Showing {artworks.length} of {totalArtworks} artworks
          </p>
        </div>
      </div>

      {/* Empty search results */}
      {artworks.length === 0 ? (
        <div className="no-results">

          <span
            className="no-results-icon"
            aria-hidden="true"
          >
            🔎
          </span>

          <h3>No Artworks Found</h3>

          <p>
            We couldn't find any artworks matching your
            current search and category filters.
            Try changing your search or resetting the filters.
          </p>

          <button
            type="button"
            className="no-results-reset"
            onClick={onResetFilters}
          >
            Reset Filters
          </button>

        </div>
      ) : (

        <div className="artwork-table">

          {/* Desktop column headings */}
          <div className="artwork-row artwork-heading">
            <span>Image</span>
            <span>Artwork Title</span>
            <span>Artist</span>
            <span>Category</span>
            <span>Date</span>
          </div>

          {/* Artwork records */}
          {artworks.map((artwork) => (
            <div
              className="artwork-row"
              key={artwork.id}
            >

              <div className="artwork-image-container">
                <ArtworkImage
                  key={artwork.imageUrl || artwork.id}
                  imageUrl={artwork.imageUrl}
                  title={artwork.title || 'Untitled artwork'}
                />
              </div>

              <span className="artwork-title">
                {artwork.title || 'Untitled'}
              </span>

              <span className="artwork-detail">
                {artwork.artist || 'Unknown Artist'}
              </span>

              <span className="artwork-detail">
                {artwork.category || 'Unknown'}
              </span>

              <span className="artwork-detail">
                {artwork.date || 'Unknown Date'}
              </span>

            </div>
          ))}

        </div>
      )}

    </section>
  )
}

export default ArtworkList
