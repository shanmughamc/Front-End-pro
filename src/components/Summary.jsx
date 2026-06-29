// Summary — live totals derived from the (filtered) expense list
function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

  // Format currency as Indian Rupees
  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(val);

  return (
    <section className="summary">
      <div className="summary-card summary-card--total">
        <span className="summary-label">Total Spent</span>
        <span className="summary-value">{formatCurrency(total)}</span>
      </div>
      <div className="summary-card summary-card--count">
        <span className="summary-label">Transactions</span>
        <span className="summary-value">{expenses.length}</span>
      </div>
      <div className="summary-card summary-card--avg">
        <span className="summary-label">Avg. per Transaction</span>
        <span className="summary-value">
          {expenses.length ? formatCurrency(total / expenses.length) : formatCurrency(0)}
        </span>
      </div>
    </section>
  );
}

export default Summary;
