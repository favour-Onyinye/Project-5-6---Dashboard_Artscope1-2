
import { useState, useEffect } from 'react'
import './App.css'

import { ARTWORK_API_URL } from './api/artworkApi.js'

import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import ArtworkList from './components/ArtworkList.jsx'
import ArtworkCategoryChart from './components/charts/ArtworkCategoryChart.jsx'
import ArtworkCenturyChart from './components/charts/ArtworkCenturyChart.jsx'
import CollectionInsights from './components/CollectionInsights.jsx'

// Normalize artwork categories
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
  // Artwork data
  const [artworks, setArtworks] = useState([])

  // Tracks which data visualization is selected
  const [activeChart, setActiveChart] = useState('category')


  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // API state
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch artworks when the application loads
  useEffect(() => {
    const controller = new AbortController()

    async function fetchArtworks() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(ARTWORK_API_URL, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(
            `Artwork API returned status ${response.status}`
          )
        }

        const data = await response.json()

        if (!Array.isArray(data.data)) {
          throw new Error('Invalid artwork data received')
        }

        // Declare iiifBaseUrl only once
        const iiifBaseUrl =
          data.config?.iiif_url ||
          'https://www.artic.edu/iiif/2'

        // Find public-domain artworks with image IDs
        const artworksWithImages = data.data.filter((artwork) => {
          return artwork.is_public_domain === true &&
            typeof artwork.image_id === 'string' &&
            artwork.image_id.trim() !== ''
        })

        // Use up to 20 artworks with available image IDs
        const selectedArtworks = artworksWithImages.slice(0, 20)

        // Build the artwork records
        
        const formattedArtworks = selectedArtworks.map((artwork) => {
          // Use the museum's recommended, commonly cached image size
          const imageUrl = artwork.image_id
            ? `${iiifBaseUrl}/${artwork.image_id}/full/843,/0/default.jpg`
            : null

          // Low-resolution preview from the API
          const fallbackImage =
            artwork.thumbnail?.lqip || null

          return {
            id: artwork.id,
            title: artwork.title || 'Untitled',
            artist: artwork.artist_title || 'Unknown Artist',
            category: artwork.artwork_type_title || 'Unknown',
            date: artwork.date_display || 'Unknown Date',
            imageUrl,
            fallbackImage
          }
        })

        // Temporary debugging information
        console.log('API artworks returned:', data.data.length)
        console.log('Artworks with image IDs:', artworksWithImages.length)
        console.log('Selected artworks:', selectedArtworks.length)
        console.log('IIIF base URL:', iiifBaseUrl)
        console.log('First image URL:', formattedArtworks[0]?.imageUrl)

        if (!controller.signal.aborted) {
          setArtworks(formattedArtworks)
        }
      } catch (err) {
        if (!controller.signal.aborted && err.name !== 'AbortError') {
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

    return () => {
      controller.abort()
    }
  }, [])

  // Get unique artwork categories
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

  // Count artworks in each category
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

  // Summary statistics
  const totalArtworks = artworks.length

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

  const totalCategories = categories.length

  // Search artworks by title
  const normalizedSearch = searchQuery.trim().toLowerCase()

  // Apply both search and category filtering
  const filteredArtworks = artworks.filter((artwork) => {
    const artworkTitle =
      typeof artwork.title === 'string'
        ? artwork.title.toLowerCase()
        : ''

    const matchesSearch =
      artworkTitle.includes(normalizedSearch)

    const normalizedSelectedCategory =
      normalizeCategory(selectedCategory)

    const matchesCategory =
      selectedCategory === 'All' ||
      (
        normalizedSelectedCategory !== '' &&
        normalizeCategory(artwork.category) ===
          normalizedSelectedCategory
      )

    return matchesSearch && matchesCategory
  })

  // Matching results
  const matchingArtworks = filteredArtworks.length

  // Active filter indicators
  const hasSearchQuery = searchQuery.trim() !== ''
  const hasCategoryFilter = selectedCategory !== 'All'
  const hasActiveFilters = hasSearchQuery || hasCategoryFilter

  // Reset both filters
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
  }

  return (
    <div className="app">
      <Header />

      <main className="dashboard">

        <div className="dashboard-intro" id="about">
          <h2>Art Collection Dashboard</h2>

          <p>
            Discover artworks, explore artists,
            and uncover interesting insights
            from museum collections.
          </p>
        </div>

        {/* Statistics */}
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
       
        {/* Project 6 - Collection insights */}
        {!loading && !error && (
          <CollectionInsights artworks={artworks} />
        )}


        {/* Project 6 - Interactive data visualizations */}
        <section
          className="analytics-section"
          aria-labelledby="analytics-title"
        >
          <div className="analytics-header">
            <div>
              <h2 id="analytics-title">Explore ArtScope Data</h2>
              <p>
                Switch between visualizations to discover
                interesting patterns in the collection.
              </p>
            </div>

            <div
              className="chart-toggle"
              role="group"
              aria-label="Choose data visualization"
            >
              <button
                type="button"
                className={
                  activeChart === 'category'
                    ? 'chart-toggle-button active'
                    : 'chart-toggle-button'
                }
                onClick={() => setActiveChart('category')}
                aria-pressed={activeChart === 'category'}
              >
                By Category
              </button>

              <button
                type="button"
                className={
                  activeChart === 'century'
                    ? 'chart-toggle-button active'
                    : 'chart-toggle-button'
                }
                onClick={() => setActiveChart('century')}
                aria-pressed={activeChart === 'century'}
              >
                By Century
              </button>
            </div>
          </div>

          {loading ? (
            <p className="chart-empty">Loading chart data...</p>
          ) : error ? (
            <p className="chart-empty">
              Charts will appear when artwork data is available.
            </p>
          ) : (
            <div className="charts-section">
              {activeChart === 'category' ? (
                <ArtworkCategoryChart artworks={artworks} />
              ) : (
                <ArtworkCenturyChart artworks={artworks} />
              )}
            </div>
          )}
        </section>

        {/* Search and filter controls */}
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

        {/* Show active filters */}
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

        {/* Matching results */}
        {!loading && !error && (
          <p className="filter-summary" aria-live="polite">
            {matchingArtworks === totalArtworks
              ? `Exploring all ${totalArtworks} artworks`
              : `${matchingArtworks} of ${totalArtworks} artworks match your filters`}
          </p>
        )}

        {/* Loading state */}
        {loading && (
          <p className="status-message" role="status">
            Loading artworks...
          </p>
        )}

        {/* Error state */}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Artwork list */}
        <div id="artworks">
          {!loading && !error && (
            <ArtworkList
              artworks={filteredArtworks}
              totalArtworks={totalArtworks}
              onResetFilters={resetFilters}
            />
          )}
        </div>

      </main>
    </div>
  )
}

export default App
