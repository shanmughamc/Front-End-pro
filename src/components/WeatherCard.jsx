/**
 * WeatherCard Component
 * Displays current weather conditions for a searched city.
 * Props:
 *   data — response from OpenWeather /weather endpoint (already shaped in App)
 */

// Format Unix timestamp → "6:32 AM" using city's own timezone offset
const formatTime = (unix, offsetSec) => {
  const d = new Date((unix + offsetSec) * 1000);
  const h = d.getUTCHours();
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`;
};

export default function WeatherCard({ data }) {
  const {
    city, country, temp, feelsLike, condition, description,
    icon, humidity, windSpeed, sunrise, sunset, timezone
  } = data;

  return (
    <div className="weather-card">
      {/* Location heading */}
      <div className="card-header">
        <div>
          <h2 className="city-name">{city}</h2>
          <p className="country">{country}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={description}
          className="weather-icon"
        />
      </div>

      {/* Temperature — the hero number */}
      <div className="temp-block">
        <span className="temp">{Math.round(temp)}</span>
        <span className="temp-unit">°C</span>
      </div>

      <p className="condition">{condition}</p>
      <p className="description">{description}</p>

      {/* Stats grid */}
      <div className="stats-grid">
        <Stat icon="💧" label="Humidity" value={`${humidity}%`} />
        <Stat icon="💨" label="Wind" value={`${windSpeed} m/s`} />
        <Stat icon="🌡️" label="Feels like" value={`${Math.round(feelsLike)}°C`} />
        <Stat icon="🌅" label="Sunrise" value={formatTime(sunrise, timezone)} />
        <Stat icon="🌇" label="Sunset" value={formatTime(sunset, timezone)} />
      </div>
    </div>
  );
}

// Small reusable stat pill
function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      <span className="stat-icon">{icon}</span>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}
