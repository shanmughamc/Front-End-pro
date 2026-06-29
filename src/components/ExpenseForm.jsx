import { useState } from "react";

const CATEGORIES = [
  "Food", "Travel", "Shopping", "Bills",
  "Entertainment", "Healthcare", "Education", "Others",
];

// Formats a Date object to YYYY-MM-DD for <input type="date">
const toDateInputValue = (dateStr) => {
  if (!dateStr) return new Date().toISOString().slice(0, 10);
  return dateStr;
};

function ExpenseForm({ initialData, onSubmit, onCancel }) {
  // Pre-populate form when editing; blank slate when adding
  const [form, setForm] = useState({
    title:    initialData?.title    ?? "",
    amount:   initialData?.amount   ?? "",
    category: initialData?.category ?? "",
    date:     toDateInputValue(initialData?.date),
  });

  const [errors, setErrors]       = useState({});
  const [submitting, setSubmitting] = useState(false);

  // ── Field change handler ─────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as the user types
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ── Validation ───────────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};
    if (!form.title.trim())                            newErrors.title    = "Expense title is required.";
    else if (form.title.trim().length < 2)             newErrors.title    = "Title must be at least 2 characters.";
    if (!form.amount)                                  newErrors.amount   = "Amount is required.";
    else if (isNaN(form.amount) || +form.amount <= 0)  newErrors.amount   = "Enter a valid positive amount.";
    if (!form.category)                                newErrors.category = "Please select a category.";
    if (!form.date)                                    newErrors.date     = "Date is required.";
    return newErrors;
  };

  // ── Submit ───────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    // Small async guard to prevent double-clicks
    await new Promise((r) => setTimeout(r, 150));
    onSubmit({ ...form, amount: parseFloat(form.amount).toFixed(2) });
    setSubmitting(false);
  };

  const isEditing = !!initialData;

  return (
    <div className="form-card" id="expense-form">
      <h2 className="form-title">{isEditing ? "✏️ Edit Expense" : "➕ New Expense"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {/* Title */}
          <div className="field">
            <label htmlFor="title" className="label">Expense Title</label>
            <input
              id="title" name="title" type="text"
              placeholder="e.g. Lunch at Café"
              className={`input ${errors.title ? "input--error" : ""}`}
              value={form.title} onChange={handleChange}
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          {/* Amount */}
          <div className="field">
            <label htmlFor="amount" className="label">Amount (₹)</label>
            <input
              id="amount" name="amount" type="number" min="0.01" step="0.01"
              placeholder="0.00"
              className={`input ${errors.amount ? "input--error" : ""}`}
              value={form.amount} onChange={handleChange}
            />
            {errors.amount && <span className="error-msg">{errors.amount}</span>}
          </div>

          {/* Category */}
          <div className="field">
            <label htmlFor="category" className="label">Category</label>
            <select
              id="category" name="category"
              className={`input ${errors.category ? "input--error" : ""}`}
              value={form.category} onChange={handleChange}
            >
              <option value="">Select category…</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <span className="error-msg">{errors.category}</span>}
          </div>

          {/* Date */}
          <div className="field">
            <label htmlFor="date" className="label">Date</label>
            <input
              id="date" name="date" type="date"
              className={`input ${errors.date ? "input--error" : ""}`}
              value={form.date} onChange={handleChange}
            />
            {errors.date && <span className="error-msg">{errors.date}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Saving…" : isEditing ? "Save Changes" : "Add Expense"}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;
