// OpenWeatherMap key — get one at https://home.openweathermap.org/api_keys
const API_KEY = "bd673a2172b621664a62c620e7808e2b";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city");
const message = document.getElementById("message");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

async function getWeather(city) {
  message.textContent = "Loading...";
  result.classList.add("hidden");

  // units=metric gives °C and wind in m/s
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message || "Could not get weather.";
      return;
    }

    showWeather(data);
    message.textContent = "";
  } catch (error) {
    message.textContent = "Something went wrong. Check your internet.";
  }
}

function showWeather(data) {
  const weather = data.weather[0];

  document.getElementById("location").textContent =
    `${data.name}, ${data.sys.country}`;
  // OpenWeatherMap gives only an icon code like "10d"; build the full image URL from it
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("condition").textContent = weather.description;
  document.getElementById("feels").textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  // wind.speed is m/s in metric; convert to km/h
  document.getElementById("wind").textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

  result.classList.remove("hidden");
}
