import React, { useState } from 'react';
import axios from 'axios';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');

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
      Weather: {weatherData.condition.description}
    </p>
  </div>
)}
    </div>
  );
}