const CATEGORIES = [
  "Food", "Travel", "Shopping", "Bills",
  "Entertainment", "Healthcare", "Education", "Others",
];

// CategoryFilter — dropdown to narrow expenses by category
function CategoryFilter({ value, onChange }) {
  return (
    <div className="filter-wrap">
      <label htmlFor="cat-filter" className="filter-label">Category</label>
      <select
        id="cat-filter"
        className="input filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}

export default CategoryFilter;
