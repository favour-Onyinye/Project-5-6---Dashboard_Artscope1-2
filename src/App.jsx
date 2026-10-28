
import { useState, useEffect } from 'react'
import './App.css'

import { ARTWORK_API_URL } from './api/artworkApi.js'

import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import ArtworkList from './components/ArtworkList.jsx'
import CollectionInsights from './components/CollectionInsights.jsx'

import ArtworkCategoryChart from './components/charts/ArtworkCategoryChart.jsx'
import ArtworkCenturyChart from './components/charts/ArtworkCenturyChart.jsx'

// Normalize artwork categories
function normalizeCategory(category) {
  if (typeof category !== 'string') return ''

  const normalized = category.trim().toLowerCase()

  if (!normalized || normalized === 'unknown') return ''

  return normalized
}

function App() {
  const [artworks, setArtworks] = useState([])
  const [activeChart, setActiveChart] = useState('category')

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [dataSource, setDataSource] = useState(null)

  // Fetch live artwork data, or use the local snapshot
  useEffect(() => {
    const controller = new AbortController()

    async function fetchArtworks() {
      try {
        setLoading(true)
        setError(null)

        let data
        let source = 'live'

        try {
          const response = await fetch(ARTWORK_API_URL, {
            signal: controller.signal
          })

          if (!response.ok) {
            throw new Error(
              `Museum API returned status ${response.status}`
            )
          }

          data = await response.json()

          if (!Array.isArray(data.data)) {
            throw new Error('Invalid live artwork response')
          }
        } catch (apiError) {
          if (controller.signal.aborted) return

          console.warn(
            'Live museum API unavailable; loading cached artworks.',
            apiError
          )

          const fallbackResponse = await fetch(
            '/artworks-fallback.json',
            { signal: controller.signal }
          )

          if (!fallbackResponse.ok) {
            throw new Error(
              'Failed to load local artwork snapshot',
              { cause: apiError }
            )
          }

          data = await fallbackResponse.json()
          source = 'snapshot'
        }

        if (!Array.isArray(data.data)) {
          throw new Error('Invalid artwork data received')
        }

        const iiifBaseUrl =
          data.config?.iiif_url ||
          'https://www.artic.edu/iiif/2'

        // Only include verified public-domain artworks
        const publicDomainArtworks = data.data.filter(
          (artwork) => artwork.is_public_domain === true
        )

        const selectedArtworks = publicDomainArtworks.slice(0, 20)

        const formattedArtworks = selectedArtworks.map((artwork) => {
          
        
        const imageUrl = artwork.image_id
          ? `${iiifBaseUrl}/${artwork.image_id}/full/843,/0/default.jpg`
          : null

        const localImageUrl = artwork.image_id
          ? `/artwork-images/${artwork.id}.jpg`
          : null

          return {
            id: artwork.id,
            title: artwork.title || 'Untitled',
            artist: artwork.artist_title || 'Unknown Artist',
            category: artwork.artwork_type_title || 'Unknown',
            date: artwork.date_display || 'Unknown Date',
            imageUrl,
            localImageUrl,
            fallbackImage: artwork.thumbnail?.lqip || null
          }
        })

        if (!controller.signal.aborted) {
          setArtworks(formattedArtworks)
          setDataSource(source)
          console.log(
            'Artworks loaded:',
            formattedArtworks.length,
            'Source:',
            source
          )
        }
      } catch (err) {
        if (!controller.signal.aborted && err.name !== 'AbortError') {
          console.error('Error fetching artworks:', err)
          setError(`Unable to load artworks: ${err.message}`)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchArtworks()

    return () => controller.abort()
  }, [])

  // Categories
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

  const categoryCounts = {}

  artworks.forEach((artwork) => {
    const category = normalizeCategory(artwork.category)

    if (!category) return

    const formattedCategory =
      category.charAt(0).toUpperCase() + category.slice(1)

    categoryCounts[formattedCategory] =
      (categoryCounts[formattedCategory] ?? 0) + 1
  })

  // Statistics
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

  // Search and category filters
  const normalizedSearch = searchQuery.trim().toLowerCase()

  const filteredArtworks = artworks.filter((artwork) => {
    const title =
      typeof artwork.title === 'string'
        ? artwork.title.toLowerCase()
        : ''

    const matchesSearch = title.includes(normalizedSearch)

    const matchesCategory =
      selectedCategory === 'All' ||
      normalizeCategory(artwork.category) ===
        normalizeCategory(selectedCategory)

    return matchesSearch && matchesCategory
  })

  const matchingArtworks = filteredArtworks.length

  const hasSearchQuery = searchQuery.trim() !== ''
  const hasCategoryFilter = selectedCategory !== 'All'
  const hasActiveFilters = hasSearchQuery || hasCategoryFilter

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

          {dataSource === 'snapshot' && (
            <p className="data-source-notice">
              Displaying a cached museum collection snapshot.
            </p>
          )}
        </div>

        {/* Summary statistics */}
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

        {/* Collection insights */}
        {!loading && !error && (
          <CollectionInsights artworks={artworks} />
        )}

        {/* Interactive charts */}
        <section
          className="analytics-section"
          aria-labelledby="analytics-title"
        >
          <div className="analytics-header">
            <div>
              <h2 id="analytics-title">Explore ArtScope Data</h2>
              <p>
                Switch between visualizations to explore
                patterns in the artwork collection.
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

        {/* Search and filters */}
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

        {/* Active filters */}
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

        {loading && (
          <p className="status-message" role="status">
            Loading artworks...
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Clickable artwork list */}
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

