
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

function App() {

  // Store artworks retrieved from the API
  const [artworks, setArtworks] = useState([])

  // Store search input
  const [searchQuery, setSearchQuery] = useState('')

  // Store selected category
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Track API loading status
  const [loading, setLoading] = useState(true)

  // Track API errors
  const [error, setError] = useState(null)

  // Fetch artwork data when the component mounts
  useEffect(() => {

    const controller = new AbortController()

    async function fetchArtworks() {

      try {
        setLoading(true)
        setError(null)

        // Send request to the museum API
        const response = await fetch(ARTWORK_API_URL, {
          signal: controller.signal
        })

        // Check if the request succeeded
        if (!response.ok) {
          throw new Error("Failed to fetch artworks")
        }

        // Convert JSON response into JavaScript data
        const data = await response.json()
        console.log("API records available:", data.pagination?.total)
        console.log("API records returned:", data.data?.length)

        // Make sure the API returned an array
        if (!Array.isArray(data.data)) {
          throw new Error("Invalid artwork data received")
        }

        // Get the museum's image service URL
        const iiifBaseUrl = data.config?.iiif_url

        // Prioritize artworks that have images
        const sortedArtworks = [...data.data].sort((a, b) => {
          return Number(Boolean(b.image_id)) -
                 Number(Boolean(a.image_id))
        })

        // Select up to 20 artworks
        const selectedArtworks = sortedArtworks.slice(0, 20)

        // Transform the API data
        const formattedArtworks = selectedArtworks.map((artwork) => {

          // Construct image URL when available
          const imageUrl =
            artwork.is_public_domain &&
            artwork.image_id &&
            iiifBaseUrl
              ? `${iiifBaseUrl}/${artwork.image_id}/full/200,/0/default.jpg`
              : null

          return {
            id: artwork.id,
            title: artwork.title || "Untitled",
            artist: artwork.artist_title || "Unknown Artist",
            category: artwork.artwork_type_title || "Unknown",
            date: artwork.date_display || "Unknown Date",
            imageUrl: imageUrl
          }
        })

        // Save artwork data in React state
        setArtworks(formattedArtworks)
        console.log("Artworks selected for ArtScope:", formattedArtworks.length)
        console.log(
          "Fetched artist names:",
          formattedArtworks.map((artwork) => artwork.artist)
        )

      } catch (err) {

        // Ignore intentionally canceled requests
        if (err.name !== 'AbortError') {
          console.error("Error fetching artworks:", err)
          setError("Unable to load artworks. Please try again.")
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

  // Extract unique artwork categories
  
  // STEP 12: Extract and normalize artwork categories
  const categories = [
    ...new Set(
      artworks
        .map((artwork) => artwork.category)
        .filter(
          (category) =>
            typeof category === 'string' &&
            category.trim() !== '' &&
            category.trim().toLowerCase() !== 'unknown'
        )
        .map((category) => category.trim().toLowerCase())
    )
  ]
    .map(
      (category) =>
        category.charAt(0).toUpperCase() + category.slice(1)
    )
    .sort((a, b) => a.localeCompare(b))


  // STATISTIC 1: Total artworks loaded
  const totalArtworks = artworks.length

  // STATISTIC 2: Number of unique identified artists
  
  // STATISTIC 2: Number of unique identified artists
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


  // STATISTIC 3: Number of artwork categories
  const totalCategories = categories.length

  // Normalize search input

  // Normalize search input
  const normalizedSearch = searchQuery.trim().toLowerCase()

  // Filter artworks using search and category
  const filteredArtworks = artworks.filter((artwork) => {

    // Check artwork title
    const matchesSearch = artwork.title
      .toLowerCase()
      .includes(normalizedSearch)

    // Check artwork category
    
    // Compare categories without capitalization or extra spaces
    const matchesCategory =
      selectedCategory === 'All' ||
      (
        typeof artwork.category === 'string' &&
        artwork.category.trim().toLowerCase() ===
          selectedCategory.trim().toLowerCase()
      )

    // Artwork must match both conditions
    return matchesSearch && matchesCategory
  })

  // STEP 10: Count artworks matching active filters
  const matchingArtworks = filteredArtworks.length

  // Reset all search and filter selections
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
  }

  return (
    <div className="app">

      {/* Header */}
      <Header />

      <main className="dashboard">

        {/* Dashboard Introduction */}
        <div className="dashboard-intro">

          <h2>Art Collection Dashboard</h2>

          <p>
            Discover artworks, explore artists,
            and uncover interesting insights
            from museum collections.
          </p>

        </div>
        
        {/* Dashboard Statistics */}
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

        {/* Search and Filter Controls */}
        <div className="controls-container">

          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <FilterBar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
          />

          <button
            type="button"
            className="reset-button"
            onClick={resetFilters}
          >
            Reset Filters
          </button>

        </div>

        {/* Display matching artwork count */}
        {!loading && !error && (
          <p className="filter-summary" aria-live="polite">
            {matchingArtworks === totalArtworks
              ? `Exploring all ${totalArtworks} artworks`
              : `${matchingArtworks} of ${totalArtworks} artworks match your filters`}
          </p>
        )}

        {/* Loading Message */}
        {loading && (
          <p className="status-message">
            Loading artworks...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Display Artwork List */}
        {!loading && !error && (
          <ArtworkList
            artworks={filteredArtworks}
            totalArtworks={totalArtworks}
          />
        )}

      </main>

    </div>
  )
}

export default App
