// MonthFilter — generates the last 12 months as filter options
function MonthFilter({ value, onChange }) {
  // Build list of YYYY-MM strings for the past 12 months (including current)
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - i);
    const yyyy = d.getFullYear();
    const mm   = String(d.getMonth() + 1).padStart(2, "0");
    const label = d.toLocaleString("default", { month: "long", year: "numeric" });
    return { value: `${yyyy}-${mm}`, label };
  });

  return (
    <div className="filter-wrap">
      <label htmlFor="month-filter" className="filter-label">Month</label>
      <select
        id="month-filter"
        className="input filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All Months</option>
        {months.map((m) => (
          <option key={m.value} value={m.value}>{m.label}</option>
        ))}
      </select>
    </div>
  );
}

export default MonthFilter;
