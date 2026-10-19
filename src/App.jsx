import { useState } from 'react'
import './App.css'

import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import ArtworkList from './components/ArtworkList.jsx'

function App() {

  // Temporary sample artwork data
  const sampleArtworks = [
    {
      id: 1,
      title: "The Great Wave off Kanagawa",
      artist: "Katsushika Hokusai",
      category: "Print"
    },
    {
      id: 2,
      title: "A Sunday on La Grande Jatte",
      artist: "Georges Seurat",
      category: "Painting"
    },
    {
      id: 3,
      title: "Nighthawks",
      artist: "Edward Hopper",
      category: "Painting"
    },
    {
      id: 4,
      title: "The Thinker",
      artist: "Auguste Rodin",
      category: "Sculpture"
    },
    {
      id: 5,
      title: "American Gothic",
      artist: "Grant Wood",
      category: "Painting"
    },
    {
      id: 6,
      title: "Water Lilies",
      artist: "Claude Monet",
      category: "Painting"
    },
    {
      id: 7,
      title: "The Old Guitarist",
      artist: "Pablo Picasso",
      category: "Painting"
    },
    {
      id: 8,
      title: "Sky Above Clouds IV",
      artist: "Georgia O'Keeffe",
      category: "Painting"
    },
    {
      id: 9,
      title: "The Basket of Apples",
      artist: "Paul Cézanne",
      category: "Painting"
    },
    {
      id: 10,
      title: "The Bedroom",
      artist: "Vincent van Gogh",
      category: "Painting"
    }
  ]

  // State for search bar
  const [searchQuery, setSearchQuery] = useState('')

  // State for category filter
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Extract unique categories
  const categories = [
    ...new Set(sampleArtworks.map((artwork) => artwork.category))
  ]

  // Calculate summary statistics
  const totalArtworks = sampleArtworks.length

  const uniqueArtists = new Set(
    sampleArtworks.map((artwork) => artwork.artist)
  ).size

  const totalCategories = categories.length

  // Filter artworks based on search and selected category
  const filteredArtworks = sampleArtworks.filter((artwork) => {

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

        <ArtworkList artworks={filteredArtworks} />

      </main>
    </div>
  )
}

export default App