function ArtworkRow({ artwork }) {
  return (
    <div className="artwork-row">
      <span>{artwork.title}</span>
      <span>{artwork.artist}</span>
      <span>{artwork.category}</span>
      <span>{artwork.date}</span>
    </div>
  )
}

export default ArtworkRow