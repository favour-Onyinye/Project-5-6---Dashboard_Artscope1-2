
import { useState } from 'react'

// Component responsible for displaying artwork images
function ArtworkImage({ imageUrl, title }) {

  // Track whether the image fails to load
  const [imageError, setImageError] = useState(false)

  // Show a placeholder when no image is available
  if (!imageUrl || imageError) {
    return (
      <div className="no-image">
        No Image Available
      </div>
    )
  }

  // Display the artwork image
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

// Main Artwork List Component
function ArtworkList({ artworks, totalArtworks }) {

  return (
    <section className="artwork-list">

      <h2>Explore Artworks</h2>

      {/* Display the number of matching artworks */}
      <p className="results-count">
        Showing {artworks.length} of {totalArtworks} artworks
      </p>

      {/* Check whether artworks are available */}
      {artworks.length === 0 ? (

        <p className="no-results">
          No artworks found. Try changing your search or filters.
        </p>

      ) : (

        <div className="artwork-table">

          {/* Table Headings */}
          <div className="artwork-row artwork-heading">
            <span>Image</span>
            <span>Artwork Title</span>
            <span>Artist</span>
            <span>Category</span>
            <span>Date</span>
          </div>

          {/* Dynamically display artwork records */}
          {artworks.map((artwork) => (

            <div
              className="artwork-row"
              key={artwork.id}
            >

              {/* Artwork Image */}
              <div className="artwork-image-container">

                <ArtworkImage
                  key={artwork.imageUrl || artwork.id}
                  imageUrl={artwork.imageUrl}
                  title={artwork.title}
                />

              </div>

              {/* Artwork Title */}
              <span className="artwork-title">
                {artwork.title}
              </span>

              {/* Artist Name */}
              <span>
                {artwork.artist}
              </span>

              {/* Artwork Category */}
              <span>
                {artwork.category}
              </span>

              {/* Artwork Date */}
              <span>
                {artwork.date}
              </span>

            </div>

          ))}

        </div>

      )}

    </section>
  )
}

export default ArtworkList
