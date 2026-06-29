// Header — app title + primary CTA to open/close the form
function Header({ onAddClick, showForm }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="header-icon">💸</span>
          <div>
            <h1 className="header-title">Expensify</h1>
            <p className="header-subtitle">Track every rupee, own every goal</p>
          </div>
        </div>
        <button className={`btn-add ${showForm ? "btn-add--cancel" : ""}`} onClick={onAddClick}>
          {showForm ? "✕ Close" : "+ Add Expense"}
        </button>
      </div>
    </header>
  );
}

export default Header;
