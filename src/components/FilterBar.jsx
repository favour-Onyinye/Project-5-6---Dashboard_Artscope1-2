
function FilterBar({
  selectedCategory,
  setSelectedCategory,
  categories,
  categoryCounts
}) {
  return (
    <div className="filter-container">

      {/* Category filter label */}
      <label htmlFor="category-filter">
        Filter by Category
      </label>

      <div className="filter-select-wrapper">

        {/* Controlled category dropdown */}
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(event.target.value)
          }
          disabled={categories.length === 0}
        >

          {/* Default option */}
          <option value="All">
            All Categories
          </option>

          {/* Dynamically display categories and counts */}
          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category} ({categoryCounts[category] ?? 0})
            </option>
          ))}

        </select>

      </div>

    </div>
  )
}

export default FilterBar
