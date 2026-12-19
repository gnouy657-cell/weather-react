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
  const [forecastData, setForecastData] = useState(null);
    const date = weatherData
    ? new Date(weatherData.time * 1000)
    : null;

  function handleSubmit(event) {
    event.preventDefault();

    if (!city.trim()) return;

    axios.get('https://weather-api-aebs.onrender.com/weather',  {
  params: {
    city: city
  }
})
    .then(response => {
  setWeatherData(response.data);
  setError('');

  axios.get('http://localhost:5000/forecast', {
    params: {
      city: city
    }
  })
  .then(forecastResponse => {
    setForecastData(forecastResponse.data);
    console.log(forecastResponse.data.daily[0]);
  })
  .catch(error => {
    console.log('Forecast error:', error);
    setForecastData(null);
  });
})
    .catch(() => {
      setWeatherData(null);
      setError('City not found. Please try again.');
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

{weatherData && (
  <div>
    <h2>{weatherData.city}</h2>

    <p>
      Temperature: {Math.round(weatherData.temperature.current)}°F
    </p>

    <p>
      <i
        className={`wi ${getWeatherIcon(weatherData.condition.description)} weather-icon-app`}
      ></i>
      Weather: {weatherData.condition.description}
    </p>

    <p>Humidity: {weatherData.temperature.humidity}%</p>

    <p>Wind Speed: {Math.round(weatherData.wind.speed)} mph</p>

    {forecastData && forecastData.daily && (
      <div className="forecast">
        <h3>5-Day Forecast</h3>

        {forecastData.daily.slice(0, 5).map((day, index) => (
          <div className="forecast-day" key={index}>
            <p>
              {new Date(day.time * 1000).toLocaleDateString('en-US', {
                weekday: 'short'
              })}
            </p>

            <i
              className={`wi ${getWeatherIcon(day.condition.description)} weather-icon-app`}
            ></i>

            <p>
              {Math.round(day.temperature.maximum)}°F / {Math.round(day.temperature.minimum)}°F
            </p>
          </div>
        ))}
      </div>
     )}
  </div>
)}
    </div>
  );
}