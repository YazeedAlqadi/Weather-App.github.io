const apikey = "560f6c731224b06bf9ceda9afa2aa6bf";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

function isDay(data) {
  const now = data.dt;
  return now >= data.sys.sunrise && now < data.sys.sunset;
}

function getWeatherIcon(data) {
  const condition = data.weather[0].main;
  const day = isDay(data);

  const icons = {
    Clear: day ? "☀️" : "🌙",
    Clouds: day ? "⛅" : "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Wind: "💨",
    Mist: "🌫️",
    Fog: "🌫️",
  };

  return icons[condition] || "🌡️";
}

function setBackground(data) {
  const app = document.querySelector(".weather-app");
  const day = isDay(data);
  const condition = data.weather[0].main;

  if (!day) {
    app.style.background = "#0f0c29";
  } else if (condition === "Clear") {
    app.style.background = "#1a6fc4";
  } else if (condition === "Rain" || condition === "Thunderstorm") {
    app.style.background = "#2c3e50";
  } else {
    app.style.background = "#16213e";
  }
}

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      document.getElementById("city-name").innerText =
        `${data.name}, ${data.sys.country}`;
      document.getElementById("temperature").innerText = `${data.main.temp}`;
      document.getElementById("description").innerText =
        data.weather[0].description;
      document.getElementById("humidity").innerText = data.main.humidity;
      document.getElementById("weather-icon").innerText = getWeatherIcon(data);
      setBackground(data);

      document.getElementById("weather-display").classList.remove("hidden");
    } else {
      console.log(data);
      alert(`Error ${data.cod}: ${data.message}`);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
