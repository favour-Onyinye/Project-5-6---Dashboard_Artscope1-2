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

        // Send request to the API
        const response = await fetch(ARTWORK_API_URL, {
          signal: controller.signal
        })

        // Check whether request succeeded
        if (!response.ok) {
          throw new Error("Failed to fetch artworks")
        }

        // Convert JSON response into JavaScript data
        const data = await response.json()

        // Transform API data into our preferred structure
        const formattedArtworks = data.data.map((artwork) => ({
          id: artwork.id,
          title: artwork.title || "Untitled",
          artist: artwork.artist_title || "Unknown Artist",
          category: artwork.artwork_type_title || "Unknown",
          date: artwork.date_display || "Unknown Date",
          imageId: artwork.image_id
        }))

        // Save artwork data in React state
        setArtworks(formattedArtworks)

      } catch (err) {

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

    return () => {
      controller.abort()
    }

  }, [])

  // Extract unique artwork categories
  const categories = [
    ...new Set(artworks.map((artwork) => artwork.category))
  ]

  // Calculate dashboard statistics
  const totalArtworks = artworks.length

  const uniqueArtists = new Set(
    artworks.map((artwork) => artwork.artist)
  ).size

  const totalCategories = categories.length

  // Filter artworks using search and category
  const filteredArtworks = artworks.filter((artwork) => {

    const matchesSearch = artwork.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      artwork.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">

      <Header />

      <main className="dashboard">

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
            value={totalArtworks}
          />

          <StatCard
            title="Unique Artists"
            value={uniqueArtists}
          />

          <StatCard
            title="Artwork Categories"
            value={totalCategories}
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

        </div>

        {/* Loading and Error Messages */}

        {loading && (
          <p className="status-message">
            Loading artworks...
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Display Artwork List */}

        {!loading && !error && (
          <ArtworkList artworks={filteredArtworks} />
        )}

      </main>

    </div>
  )
}

export default App
