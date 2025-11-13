// server.js (CommonJS)
const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend files from /public
app.use(express.static("public"));

app.get("/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: "Missing city parameter" });

  const apiKey = process.env.WEATHER_KEY;
  if (!apiKey) return res.status(500).json({ error: "Server misconfigured: missing WEATHER_KEY" });

  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;

  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    // Pass through API error message if present
    if (err.response && err.response.data) {
      return res.status(err.response.status || 500).json(err.response.data);
    }
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running: http://localhost:${PORT}`);
});
