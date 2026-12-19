const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Weather API server is running!");
});

app.get("/weather", async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({
      error: "Please enter a city name."
    });
  }

  try {
    const response = await axios.get(
      "https://api.shecodes.io/weather/v1/current",
      {
        params: {
          query: city,
          key: process.env.SHECODES_API_KEY,
          units: "imperial"
        }
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error("Weather API error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve weather data."
    });
  }
});

app.get("/forecast", async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({
      error: "Please enter a city name."
    });
  }

  try {
    const response = await axios.get(
      "https://api.shecodes.io/weather/v1/forecast",
      {
        params: {
          query: city,
          key: process.env.SHECODES_API_KEY,
          units: "imperial"
        }
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error("Forecast API error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve forecast data."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});