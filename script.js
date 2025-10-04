async function getWeatherByCity() {
  const city = document.getElementById("cityInput").value.trim();  
if (city === "") {
    alert("Please enter a city name!");
    return;
  }
  const url = `https://api.weatherapi.com/v1/current.json?key=d07b4e3e029b47e2ac8141401250410&q=${city}&aqi=yes`;

  try {
    // Fetch data from the API
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      document.getElementById("weatherResult").innerHTML = `<p>City not found 😞</p>`;
      return;
    }
    displayWeather(data);
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = `<p>Something went wrong ⚠️</p>`;
    console.error(error);
  }
}

// Display weather
function displayWeather(data) {
  document.getElementById("weatherResult").innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <img src="https:${data.current.condition.icon}" alt="Weather icon">
    <p>🌡️ Temperature: ${data.current.temp_c} °C</p>
    <p>🌥️ Condition: ${data.current.condition.text}</p>
    <p>💧 Humidity: ${data.current.humidity}%</p>
    <p>🌬️ Wind: ${data.current.wind_kph} km/h</p>
    <p>🌍 Air Quality (PM2.5): ${data.current.air_quality.pm2_5.toFixed(1)} µg/m³</p>
  `;
}
