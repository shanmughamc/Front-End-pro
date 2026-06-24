/**
 * Forecast Component
 * Renders a 5-day daily forecast from the OpenWeather /forecast endpoint.
 * The free-tier API returns 3-hour intervals; we sample noon each day.
 * Props:
 *   items — array of shaped forecast objects (built in App.jsx)
 */

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Forecast({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="forecast-section">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {items.map((day, i) => {
          const date = new Date(day.dt * 1000);
          const dayName = i === 0 ? 'Today' : DAYS[date.getDay()];

          return (
            <div className="forecast-card" key={day.dt}>
              <p className="forecast-day">{dayName}</p>
              <img
                src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                alt={day.description}
                className="forecast-icon"
              />
              <p className="forecast-condition">{day.condition}</p>
              <div className="forecast-temps">
                <span className="forecast-high">{Math.round(day.tempMax)}°</span>
                <span className="forecast-low">{Math.round(day.tempMin)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
