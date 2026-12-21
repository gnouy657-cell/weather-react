import React from 'react';
import Weather from './Weather';
import './App.css';


export default function App() {
  return (
    <div className="App">
      <div className="weather-container">
      <h1>🌤️Weather Search Engine🌤️</h1>
      <Weather />
     </div>

      <footer>
        <p>
          This project was coded by Brooke Thao and is open&#8209;sourced on{" "}
          <a
            href="https://github.com/gnouy657-cell/weather-react"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>.
        </p>
        <p>
          Hosted on{" "}
          <a
            href="https://weather-react-zui5.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Render
          </a>.
        </p>
      </footer>
    </div>
  );
}