import ExpenseItem from "./ExpenseItem";

// ExpenseList — renders the table or empty state
function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration">🪙</div>
        <h3 className="empty-title">No expenses yet</h3>
        <p className="empty-msg">
          Hit <strong>+ Add Expense</strong> to log your first transaction.<br />
          Your data is saved locally — nothing leaves your browser.
        </p>
      </div>
    );
  }

  return (
    <div className="list-card">
      <div className="list-header">
        <span className="list-count">{expenses.length} expense{expenses.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Desktop table */}
      <div className="table-wrap">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th className="col-amount">Amount</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout — rendered via CSS show/hide */}
      <div className="cards-wrap">
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id + "-card"}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
            cardMode
          />
        ))}
      </div>
    </div>
  );
}

export default ExpenseList;
