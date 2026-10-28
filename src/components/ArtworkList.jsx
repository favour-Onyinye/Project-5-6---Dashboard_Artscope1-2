import { useState } from 'react'
import { Link } from 'react-router';
// Displays an artwork image or a fallback


function ArtworkImage({
  localImageUrl,
  imageUrl,
  fallbackImage,
  title
}) {
  const [sourceIndex, setSourceIndex] = useState(0)

  const sources = [
    localImageUrl,
    imageUrl,
    fallbackImage
  ].filter(Boolean)

  const currentSource = sources[sourceIndex]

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
      className="artwork-image"
      loading="lazy"
      onError={() => {
        setSourceIndex((previous) => previous + 1)
      }}
    />
  )
}


// Displays the filtered artwork collection
function ArtworkList({
  artworks,
  totalArtworks,
  onResetFilters
}) {
  return (
    <section
      className="artwork-list"
      aria-labelledby="artwork-list-title"
    >
      <div className="artwork-list-header">
        <div>
          <h2 id="artwork-list-title">
            Explore Artworks
          </h2>

          <p className="results-count">
            Showing {artworks.length} of {totalArtworks} artworks
          </p>
        </div>
      </div>

      {artworks.length === 0 ? (
        <div className="no-results">
          <span className="no-results-icon" aria-hidden="true">
            🔎
          </span>

          <h3>No Artworks Found</h3>

          <p>
            We couldn't find any artworks matching
            your current search and category filters.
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

          <div className="artwork-row artwork-heading">
            <span>Image</span>
            <span>Artwork Title</span>
            <span>Artist</span>
            <span>Category</span>
            <span>Date</span>
          </div>

          
          {artworks.map((artwork) => (
            <div className="artwork-row" key={artwork.id}>

              <div className="artwork-image-container">
                <Link
                  to={`/artwork/${artwork.id}`}
                  aria-label={`View details for ${artwork.title || 'Untitled artwork'}`}
                >
                  
                <ArtworkImage
                  key={`${artwork.id}-${artwork.imageUrl}`}
                  localImageUrl={artwork.localImageUrl}
                  imageUrl={artwork.imageUrl}
                  fallbackImage={artwork.fallbackImage}
                  title={artwork.title || 'Untitled artwork'}
                />

                </Link>
              </div>

              <Link
                to={`/artwork/${artwork.id}`}
                className="artwork-title artwork-link"
              >
                {artwork.title || 'Untitled'}
              </Link>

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
