/**
 * SearchBar Component
 * Handles city search input with Enter-key support and recent search history.
 * Props:
 *   onSearch(city) — called when user submits a city name
 *   loading       — disables input during API fetch
 */
import { useState } from 'react';

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');
  // Recent searches stored in local state (persisted via localStorage in App)
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wx_history') || '[]');
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);

  const submit = (city) => {
    const trimmed = (city || input).trim();
    if (!trimmed) return;

    // Update history — keep last 5 unique entries
    const updated = [trimmed, ...history.filter(h => h.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
    setHistory(updated);
    localStorage.setItem('wx_history', JSON.stringify(updated));

    onSearch(trimmed);
    setInput('');
    setShowHistory(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') submit();
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('wx_history');
    setShowHistory(false);
  };

  return (
    <div className="search-wrapper">
      <div className="search-bar">
        {/* Search icon */}
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          placeholder="Search city… e.g. Chennai, London"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          onFocus={() => setShowHistory(true)}
          onBlur={() => setTimeout(() => setShowHistory(false), 150)}
          disabled={loading}
          aria-label="City search"
          className="search-input"
        />

        <button
          className="search-btn"
          onClick={() => submit()}
          disabled={loading || !input.trim()}
          aria-label="Search"
        >
          {loading ? (
            <span className="spinner" />
          ) : (
            'Search'
          )}
        </button>
      </div>

      {/* Recent search history dropdown */}
      {showHistory && history.length > 0 && (
        <div className="history-dropdown">
          <div className="history-header">
            <span>Recent</span>
            <button className="clear-btn" onMouseDown={clearHistory}>Clear</button>
          </div>
          {history.map((city, i) => (
            <button
              key={i}
              className="history-item"
              onMouseDown={() => submit(city)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <polyline points="12 8 12 12 14 14" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
