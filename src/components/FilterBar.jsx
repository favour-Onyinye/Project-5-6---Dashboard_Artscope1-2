function FilterBar({
  selectedCategory,
  setSelectedCategory,
  categories
}) {
  return (
    <div className="filter-container">
      <label htmlFor="category-filter">
        Filter by Category
      </label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        <option value="All">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FilterBar
