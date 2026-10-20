

function SearchBar({ searchQuery, setSearchQuery }) {

  // Clear only the search input
  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <div className="search-container">

      {/* Search label */}
      <label htmlFor="artwork-search">
        Search Artworks
      </label>

      <div className="search-input-wrapper">

        {/* Search icon */}
        <span
          className="search-icon"
          aria-hidden="true"
        >
          🔍
        </span>

        {/* Controlled search input */}
        <input
          id="artwork-search"
          type="search"
          placeholder="Search by artwork title..."
          value={searchQuery}
          onChange={(event) =>
            setSearchQuery(event.target.value)
          }
          autoComplete="off"
        />

        {/* Clear button */}
        {searchQuery.length > 0 && (
          <button
            type="button"
            className="clear-search-button"
            onClick={clearSearch}
            aria-label="Clear artwork search"
          >
            ×
          </button>
        )}

      </div>

    </div>
  )
}

export default SearchBar

