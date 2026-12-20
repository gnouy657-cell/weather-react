import React, { useState } from 'react';
import axios from 'axios';

function getWeatherIcon(description) {
  let condition = description.toLowerCase();

  if (condition.includes("thunder")) {
    return "wi-thunderstorm";
  } else if (
    condition.includes("rain") ||
    condition.includes("drizzle")
  ) {
    return "wi-rain";
  } else if (condition.includes("snow")) {
    return "wi-snow";
  } else if (
    condition.includes("fog") ||
    condition.includes("mist")
  ) {
    return "wi-fog";
  } else if (condition.includes("clear")) {
    return "wi-day-sunny";
  } else if (
    condition.includes("few clouds") ||
    condition.includes("broken clouds")
  ) {
    return "wi-day-cloudy";
  } else if (condition.includes("cloud")) {
    return "wi-cloudy";
  }

  return "wi-cloud";
}

export default function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('F');
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!city.trim()) return;
    setLoading(true);

    axios.get('https://weather-api-aebs.onrender.com/weather',  {
  params: {
    city: city
  }
})
    .then(response => {
  setWeatherData(response.data);
  setError('');
})
    .catch(() => {
      setWeatherData(null);
      setError('City not found. Please try again.');
    })
    .finally(() => {
  setLoading(false);
});
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Enter city name"
          value={city}
          onChange={event => setCity(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p>{error}</p>}
      {loading && (
  <div className="loading-dots" role="status" aria-label="Loading weather">
    <span></span>
    <span></span>
    <span></span>
  </div>
)}

{weatherData && (
  <div className="weather-main">

    <div className="weather-info">
      <h2>{weatherData.city}</h2>

      <p>
        {new Date(weatherData.time * 1000).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}{" "}
        {new Date(weatherData.time * 1000).toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })},{" "}
        {weatherData.condition.description}
      </p>

      <p>
        Humidity: {weatherData.temperature.humidity}%,
        {" "}Wind: {Math.round(weatherData.wind.speed)} mph
      </p>
    </div>

<div className="weather-visual">
  <i
    className={`wi ${getWeatherIcon(weatherData.condition.description)} weather-icon-app`}
  ></i>

  <div className="temperature-group">
    <span className="temperature">
      {unit === 'F'
        ? Math.round(weatherData.temperature.current)
        : Math.round((weatherData.temperature.current - 32) * 5 / 9)}
    </span>

    <div className="temperature-toggle">
      <a href="#fahrenheit" onClick={(event) => {
        event.preventDefault();
        setUnit('F');
      }}>°F</a>
      {" | "}
      <a href="#celsius" onClick={(event) => {
        event.preventDefault();
        setUnit('C');
      }}>°C</a>
    </div>
  </div>
  </div>
  </div>
)}
    </div>
  );
}