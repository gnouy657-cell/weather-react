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

function formatDay(timestamp) {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    weekday: "short"
  });
}

export default function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('F');
  const [loading, setLoading] = useState(false);
  const [forecastData, setForecastData] = useState(null);
 
function handleSubmit(event) {
  event.preventDefault();

  if (!city.trim()) return;

  setLoading(true);
  setError('');
  setForecastData(null);

  Promise.all([
    axios.get('https://weather-api-aebs.onrender.com/weather', {
      params: { city: city }
    }),
    axios.get('https://weather-api-aebs.onrender.com/forecast', {
      params: { city: city }
    })
  ])
    .then(([weatherResponse, forecastResponse]) => {
      setWeatherData(weatherResponse.data);
      setForecastData(forecastResponse.data);
    })
    .catch(() => {
      setWeatherData(null);
      setForecastData(null);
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
  Humidity: {weatherData.temperature.humidity}%
</p>

<p>
  Wind: {Math.round(weatherData.wind.speed)} mph
</p>

<p>
  Coordinates: {weatherData.coordinates.latitude},
  {weatherData.coordinates.longitude}
</p>
    </div>

<div className="weather-icon-wrapper">
  {weatherData.condition.description.toLowerCase().includes("rain") ||
   weatherData.condition.description.toLowerCase().includes("drizzle") ? (
    <>
      <i className="wi wi-cloud weather-icon-app"></i>
      <span className="rain-drops">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </>
  ) : weatherData.condition.description.toLowerCase().includes("snow") ? (
    <>
      <i className="wi wi-cloud weather-icon-app"></i>
      <span className="snowflakes">
        <span>❄</span>
        <span>❄</span>
        <span>❄</span>
      </span>
    </>
) : weatherData.condition.description.toLowerCase().includes("few clouds") ||
    weatherData.condition.description.toLowerCase().includes("scattered clouds") ? (
  <div className="partly-cloudy-icon">
    <i className="wi wi-day-sunny weather-icon-app"></i>
    <i className="wi wi-cloud weather-icon-app"></i>
  </div>
) : (
  <i className={`wi ${getWeatherIcon(weatherData.condition.description)} weather-icon-app`}></i>
)}
</div>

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
)}

{forecastData && (
  <div className="forecast">
    {forecastData.daily.slice(0, 5).map((day, index) => (
      <div className="forecast-day" key={day.time}>
        <div className="forecast-day-date">
          {index === 0 ? "Today" : formatDay(day.time)}
        </div>

 <div className="forecast-day-icon">
  {day.condition.description.toLowerCase().includes("rain") ||
   day.condition.description.toLowerCase().includes("drizzle") ? (
    <div className="weather-icon-wrapper">
      <i className="wi wi-cloud weather-icon-app"></i>
      <span className="rain-drops">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </div>
  ) : day.condition.description.toLowerCase().includes("snow") ? (
    <div className="weather-icon-wrapper">
      <i className="wi wi-cloud weather-icon-app"></i>
      <span className="snowflakes">
        <span>❄</span>
        <span>❄</span>
        <span>❄</span>
      </span>
    </div>
  ) : day.wind.speed >= 1 ? (
    <div className="weather-icon-wrapper">
      <i className="wi wi-cloud weather-icon-app"></i>
      <span className="wind-lines">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </div>
  ) : (
    <div className="weather-icon-wrapper">
      <i className={`wi ${getWeatherIcon(day.condition.description)} weather-icon-app`}></i>
    </div>
  )}
</div>
        <div className="forecast-day-temperatures">
          <strong>
            {Math.round(day.temperature.maximum)}°F
          </strong>

          <span>
            {Math.round(day.temperature.minimum)}°F
          </span>
        </div>

        <div className="forecast-day-temperatures">
          <strong>
            {Math.round((day.temperature.maximum - 32) * 5 / 9)}°C
          </strong>

          <span>
            {Math.round((day.temperature.minimum - 32) * 5 / 9)}°C
          </span>
        </div>
      </div>
    ))}
  </div>
)}
    </div>
  );
  }