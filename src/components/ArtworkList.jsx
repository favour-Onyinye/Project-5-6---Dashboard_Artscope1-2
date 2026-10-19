function ArtworkList({ artworks, totalArtworks }) {
  return (
    <div className="artwork-list">

      <h2>Explore Artworks</h2>

      <p className="results-count">
        Showing {artworks.length} of {totalArtworks} artworks
      </p>

      {artworks.length === 0 ? (

        <p>No artworks found.</p>

      ) : (

        <div className="artwork-table">

          <div className="artwork-row artwork-heading">
            <span>Artwork Title</span>
            <span>Artist</span>
            <span>Category</span>
            <span>Date</span>
          </div>

          {artworks.map((artwork) => (

            <div className="artwork-row" key={artwork.id}>

              <span>{artwork.title}</span>

              <span>{artwork.artist}</span>

              <span>{artwork.category}</span>

              <span>{artwork.date}</span>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default ArtworkList