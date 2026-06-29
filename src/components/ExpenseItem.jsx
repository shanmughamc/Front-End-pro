import { useState } from "react";

// Emoji badge per category for quick visual scanning
const CATEGORY_META = {
  Food:          { icon: "🍔", color: "#f97316" },
  Travel:        { icon: "✈️",  color: "#3b82f6" },
  Shopping:      { icon: "🛍️", color: "#a855f7" },
  Bills:         { icon: "📄", color: "#ef4444" },
  Entertainment: { icon: "🎬", color: "#ec4899" },
  Healthcare:    { icon: "💊", color: "#10b981" },
  Education:     { icon: "📚", color: "#6366f1" },
  Others:        { icon: "📦", color: "#6b7280" },
};

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(val);

const formatDate = (dateStr) =>
  new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });

// ExpenseItem — one row (table) or one card (mobile), controlled by `cardMode` prop
function ExpenseItem({ expense, onEdit, onDelete, cardMode = false }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const meta = CATEGORY_META[expense.category] || CATEGORY_META.Others;

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(expense.id);
    } else {
      setConfirmDelete(true);
      // Auto-reset after 3 s so the user can change their mind
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const badge = (
    <span className="category-badge" style={{ "--badge-color": meta.color }}>
      <span className="badge-icon">{meta.icon}</span>
      {expense.category}
    </span>
  );

  const actions = (
    <div className="item-actions">
      <button className="btn-edit" onClick={() => onEdit(expense)} aria-label="Edit expense">
        ✏️ Edit
      </button>
      <button
        className={`btn-delete ${confirmDelete ? "btn-delete--confirm" : ""}`}
        onClick={handleDeleteClick}
        aria-label="Delete expense"
      >
        {confirmDelete ? "⚠️ Confirm?" : "🗑️ Delete"}
      </button>
    </div>
  );

  // ── Card layout (mobile) ─────────────────────────────────────────────────────
  if (cardMode) {
    return (
      <div className="expense-card">
        <div className="expense-card__top">
          <span className="expense-card__title">{expense.title}</span>
          <span className="expense-card__amount">{formatCurrency(expense.amount)}</span>
        </div>
        <div className="expense-card__meta">
          {badge}
          <span className="expense-card__date">📅 {formatDate(expense.date)}</span>
        </div>
        {actions}
      </div>
    );
  }

  // ── Table row (desktop) ──────────────────────────────────────────────────────
  return (
    <tr className="expense-row">
      <td className="td-title">{expense.title}</td>
      <td>{badge}</td>
      <td className="td-date">{formatDate(expense.date)}</td>
      <td className="td-amount">{formatCurrency(expense.amount)}</td>
      <td>{actions}</td>
    </tr>
  );
}

export default ExpenseItem;
