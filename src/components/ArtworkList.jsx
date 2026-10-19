function ArtworkList({ artworks, totalArtworks }) {
  return (
    <section className="artwork-list">

      <h2>Explore Artworks</h2>

      {/* Display the number of matching artworks */}

      <p className="results-count">
        Showing {artworks.length} of {totalArtworks} artworks
      </p>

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

          {/* Dynamically display artworks */}

          {artworks.map((artwork) => (

            <div className="artwork-row" key={artwork.id}>

              {/* Artwork Image */}

              <div className="artwork-image-container">

                {artwork.imageUrl ? (

                  <img
                    src={artwork.imageUrl}
                    alt={artwork.title}
                    className="artwork-image"
                    loading="lazy"
                  />

                ) : (

                  <div className="no-image">
                    No Image
                  </div>

                )}

              </div>

              {/* Artwork Title */}

              <span className="artwork-title">
                {artwork.title}
              </span>

              {/* Artist */}

              <span>
                {artwork.artist}
              </span>

              {/* Category */}

              <span>
                {artwork.category}
              </span>

              {/* Date */}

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