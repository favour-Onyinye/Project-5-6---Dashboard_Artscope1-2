function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-container">
      <label htmlFor="artwork-search">
        Search Artworks
      </label>

      <input
        id="artwork-search"
        type="text"
        placeholder="Search by artwork title..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
    </div>
  )
}

export default SearchBar