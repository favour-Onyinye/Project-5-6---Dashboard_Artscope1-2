
function FilterBar({
  selectedCategory,
  setSelectedCategory,
  categories,
  categoryCounts
}) {
  return (
    <div className="filter-container">

      {/* Filter label */}
      <label htmlFor="category-filter">
        Filter by Category
      </label>

      <div className="filter-select-wrapper">

        {/* Category dropdown */}
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(event.target.value)
          }
          disabled={categories.length === 0}
        >

          <option value="All">
            All Categories
          </option>

          {/* Generate options dynamically */}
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

