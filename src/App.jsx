import { useState, useEffect } from "react";
import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import MonthFilter from "./components/MonthFilter";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

// Unique ID generator using timestamp + random string
const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function App() {
  // ── Core state ──────────────────────────────────────────────────────────────
  const [expenses, setExpenses] = useState(() => {
    // Hydrate from localStorage on first render
    try {
      const stored = localStorage.getItem("expenses");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [editingExpense, setEditingExpense] = useState(null); // null = adding, object = editing
  const [searchQuery, setSearchQuery]       = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [monthFilter, setMonthFilter]       = useState("All");
  const [showForm, setShowForm]             = useState(false);

  // ── Persist to localStorage whenever expenses change ────────────────────────
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // ── CRUD handlers ───────────────────────────────────────────────────────────
  const handleAddExpense = (formData) => {
    const newExpense = { id: generateId(), ...formData };
    setExpenses((prev) => [newExpense, ...prev]); // newest first
    setShowForm(false);
  };

  const handleUpdateExpense = (formData) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === editingExpense.id ? { ...e, ...formData } : e))
    );
    setEditingExpense(null);
    setShowForm(false);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleEditClick = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
    // Scroll form into view on mobile
    setTimeout(() => document.getElementById("expense-form")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const handleCancelForm = () => {
    setEditingExpense(null);
    setShowForm(false);
  };

  // ── Derived filtered list ────────────────────────────────────────────────────
  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch   = e.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || e.category === categoryFilter;
    const matchesMonth    = monthFilter === "All" || e.date.startsWith(monthFilter);
    return matchesSearch && matchesCategory && matchesMonth;
  });

  return (
    <div className="app">
      <Header onAddClick={() => { setEditingExpense(null); setShowForm((v) => !v); }} showForm={showForm} />

      <main className="main-content">
        {/* Summary cards */}
        <Summary expenses={filteredExpenses} />

        {/* Expense form — shown when adding or editing */}
        {showForm && (
          <ExpenseForm
            key={editingExpense?.id ?? "new"} // remount when switching between add/edit
            initialData={editingExpense}
            onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
            onCancel={handleCancelForm}
          />
        )}

        {/* Filters row */}
        <div className="filters-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryFilter value={categoryFilter} onChange={setCategoryFilter} />
          <MonthFilter value={monthFilter} onChange={setMonthFilter} />
        </div>

        {/* Expense list */}
        <ExpenseList
          expenses={filteredExpenses}
          onEdit={handleEditClick}
          onDelete={handleDeleteExpense}
        />
      </main>
    </div>
  );
}

export default App;
