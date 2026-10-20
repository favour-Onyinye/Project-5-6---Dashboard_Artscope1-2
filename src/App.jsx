import { useState, useEffect } from 'react'
import './App.css'

// Import API URL
import { ARTWORK_API_URL } from './api/artworkApi.js'

// Import React components
import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import ArtworkList from './components/ArtworkList.jsx'

// STEP 16: Normalize artwork categories
function normalizeCategory(category) {
  if (typeof category !== 'string') {
    return ''
  }

  const normalized = category.trim().toLowerCase()

  if (!normalized || normalized === 'unknown') {
    return ''
  }

  return normalized
}

function App() {

  // Store artwork data
  const [artworks, setArtworks] = useState([])

  // Store search input
  const [searchQuery, setSearchQuery] = useState('')

  // Store selected category
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Track API loading and errors
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // STEP 6: Fetch artwork data
  useEffect(() => {
    const controller = new AbortController()

    async function fetchArtworks() {
      try {
        setLoading(true)
        setError(null)

        // Request artwork data
        const response = await fetch(ARTWORK_API_URL, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error('Failed to fetch artworks')
        }

        // Parse the API response
        const data = await response.json()

        // Validate the response
        if (!Array.isArray(data.data)) {
          throw new Error('Invalid artwork data received')
        }

        // Get museum image server URL
        const iiifBaseUrl =
          data.config?.iiif_url ||
          'https://www.artic.edu/iiif/2'

        // Prioritize public-domain artworks with images
        const sortedArtworks = [...data.data].sort((a, b) => {
          const aHasImage = Boolean(
            a.is_public_domain && a.image_id
          )

          const bHasImage = Boolean(
            b.is_public_domain && b.image_id
          )

          return Number(bHasImage) - Number(aHasImage)
        })

        // Select up to 20 artworks
        const selectedArtworks = sortedArtworks.slice(0, 20)

        // Transform the API response
        const formattedArtworks = selectedArtworks.map((artwork) => {

          const imageUrl =
            artwork.is_public_domain && artwork.image_id
              ? `${iiifBaseUrl}/${artwork.image_id}/full/200,/0/default.jpg`
              : null

          return {
            id: artwork.id,
            title: artwork.title || 'Untitled',
            artist: artwork.artist_title || 'Unknown Artist',
            category: artwork.artwork_type_title || 'Unknown',
            date: artwork.date_display || 'Unknown Date',
            imageUrl
          }
        })

        // Update artwork state
        if (!controller.signal.aborted) {
          setArtworks(formattedArtworks)
        }

      } catch (err) {

        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          console.error('Error fetching artworks:', err)
          setError('Unable to load artworks. Please try again.')
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchArtworks()

    // Cleanup function
    return () => {
      controller.abort()
    }

  }, [])

  // STEP 16: Extract unique normalized categories
  const categories = [
    ...new Set(
      artworks
        .map((artwork) => normalizeCategory(artwork.category))
        .filter(Boolean)
    )
  ]
    .map((category) =>
      category.charAt(0).toUpperCase() + category.slice(1)
    )
    .sort((a, b) => a.localeCompare(b))

  // STEP 16: Count artworks in each category
  const categoryCounts = {}

  artworks.forEach((artwork) => {
    const category = normalizeCategory(artwork.category)

    if (!category) {
      return
    }

    const formattedCategory =
      category.charAt(0).toUpperCase() + category.slice(1)

    categoryCounts[formattedCategory] =
      (categoryCounts[formattedCategory] ?? 0) + 1
  })

  // STATISTIC 1: Total artworks loaded
  const totalArtworks = artworks.length

  // STATISTIC 2: Unique identified artists
  const uniqueArtists = new Set(
    artworks
      .map((artwork) => artwork.artist)
      .filter((artist) =>
        typeof artist === 'string' &&
        artist.trim() !== '' &&
        artist.trim().toLowerCase() !== 'unknown artist'
      )
      .map((artist) => artist.trim().toLowerCase())
  ).size

  // STATISTIC 3: Unique artwork categories
  const totalCategories = categories.length

  // STEP 14: Normalize the search query
  const normalizedSearch = searchQuery.trim().toLowerCase()

  // STEP 16: Filter by artwork title AND category
  const filteredArtworks = artworks.filter((artwork) => {

    // Search by title
    const artworkTitle =
      typeof artwork.title === 'string'
        ? artwork.title.toLowerCase()
        : ''

    const matchesSearch =
      artworkTitle.includes(normalizedSearch)

    // Filter by category
    const normalizedSelectedCategory =
      normalizeCategory(selectedCategory)

    const matchesCategory =
      selectedCategory === 'All' ||
      (
        normalizedSelectedCategory !== '' &&
        normalizeCategory(artwork.category) ===
          normalizedSelectedCategory
      )

    // Both conditions must match
    return matchesSearch && matchesCategory
  })

  // STEP 10: Count matching artworks
  const matchingArtworks = filteredArtworks.length
  // STEP 17: Determine which filters are active
  const hasSearchQuery = searchQuery.trim() !== ''

  const hasCategoryFilter = selectedCategory !== 'All'

  const hasActiveFilters = hasSearchQuery || hasCategoryFilter

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
  }

  return (
    <div className="app">

      {/* Header */}
      <Header />

      <main className="dashboard">

        {/* Dashboard introduction */}
        <div className="dashboard-intro">

          <h2>Art Collection Dashboard</h2>

          <p>
            Discover artworks, explore artists,
            and uncover interesting insights
            from museum collections.
          </p>

        </div>

        {/* Dashboard statistics */}
       
        {/* Dashboard statistics */}
        <div className="stats-container">

          <StatCard
            title="Total Artworks"
            value={loading || error ? null : totalArtworks}
            icon="🎨"
            description="Artworks currently loaded"
            color="purple"
          />

          <StatCard
            title="Unique Artists"
            value={loading || error ? null : uniqueArtists}
            icon="👩‍🎨"
            description="Identified artists in the collection"
            color="blue"
          />

          <StatCard
            title="Artwork Categories"
            value={loading || error ? null : totalCategories}
            icon="🖼️"
            description="Different types of artwork"
            color="green"
          />

        </div>


        {/* Search and category controls */}
        <div className="controls-container">

          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <FilterBar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
            categoryCounts={categoryCounts}
          />

          <button
            type="button"
            className="reset-button"
            onClick={resetFilters}
          >
            Reset Filters
          </button>

        </div>


        {/* STEP 17: Display active filters */}
        {!loading && !error && hasActiveFilters && (
          <div className="active-filters">

            <span className="active-filters-label">
              Active Filters:
            </span>

            {hasSearchQuery && (
              <span className="filter-tag">
                Search: {searchQuery.trim()}
              </span>
            )}

            {hasCategoryFilter && (
              <span className="filter-tag">
                Category: {selectedCategory}
              </span>
            )}

          </div>
        )}


        {/* Matching artwork count */}
        {!loading && !error && (
          <p className="filter-summary" aria-live="polite">
            {matchingArtworks === totalArtworks
              ? `Exploring all ${totalArtworks} artworks`
              : `${matchingArtworks} of ${totalArtworks} artworks match your filters`}
          </p>
        )}

        {/* Loading message */}
        {loading && (
          <p className="status-message" role="status">
            Loading artworks...
          </p>
        )}

        {/* Error message */}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Display filtered artwork records */}
        {!loading && !error && (
          
          <ArtworkList
            artworks={filteredArtworks}
            totalArtworks={totalArtworks}
            onResetFilters={resetFilters}
          />

        )}

      </main>
    </div>
  )
}

export default App
