import "./FilterSort.css";

function FilterSort({
  category,
  setCategory,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="filter-sort">

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Beach">Beach</option>
        <option value="Hill Station">Hill Station</option>
        <option value="Historical">Historical</option>
        <option value="Nature">Nature</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="name">Name (A-Z)</option>
        <option value="priceLow">Price Low → High</option>
        <option value="priceHigh">Price High → Low</option>
        <option value="rating">Rating High → Low</option>
      </select>

    </div>
  );
}

export default FilterSort;