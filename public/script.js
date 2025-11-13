// script.js
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const searchBtn = document.getElementById("search-btn");
const box = document.getElementById("weather-box");

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");
  toggleBtn.textContent = body.classList.contains("dark")
    ? "🌤️ Light Mode"
    : "🌙 Dark Mode";
});

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("city-input").value.trim();
  if (!city) {
    box.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  try {
    const res = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();

    if (res.status !== 200) {
      // Weather API may return { error: { message: "..." } }
      const errMsg = data && data.error && data.error.message ? data.error.message : "Failed to fetch";
      box.innerHTML = `<p>❌ ${errMsg}</p>`;
      return;
    }

    const weatherHTML = `
      <img src="https:${data.current.condition.icon}" alt="icon">
      <div class="temp">${data.current.temp_c}°C</div>
      <div class="desc">${data.current.condition.text}</div>
      <h3>${data.location.name}, ${data.location.country}</h3>
      <div class="extra-info">
        <div>💧 ${data.current.humidity}% Humidity</div>
        <div>🌬️ ${data.current.wind_kph} km/h Wind</div>
      </div>
    `;
    box.innerHTML = weatherHTML;
  } catch (err) {
    console.error(err);
    box.innerHTML = "<p>Something went wrong. Try again later.</p>";
  }
}
