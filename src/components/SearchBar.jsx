// SearchBar — real-time text filter by expense title
function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <span className="search-icon">🔍</span>
      <input
        type="search"
        className="input search-input"
        placeholder="Search expenses…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search expenses by title"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange("")} aria-label="Clear search">
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
