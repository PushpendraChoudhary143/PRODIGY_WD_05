const apiKey = "184e141065005acc52f0b656b5226443";
const weatherOutput = document.getElementById('weather-output');

// Fetch weather by city name (now uses input parameter, not hardcoded)
document.getElementById('getWeatherBtn').onclick = function () {
  const city = document.getElementById('city-input').value.trim();
  if (!city) {
    weatherOutput.innerHTML = "Please enter a city name!";
    return;
  }
  fetchWeatherByCity(city);
};

// Fetch weather by user's location (now uses location coordinates)
document.getElementById('getLocationBtn').onclick = function () {
  if ('geolocation' in navigator) {
    weatherOutput.innerHTML = "Getting your location...";
    navigator.geolocation.getCurrentPosition(pos => {
      fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
    }, () => {
      weatherOutput.innerHTML = "Unable to retrieve your location.";
    });
  } else {
    weatherOutput.innerHTML = "Geolocation not supported.";
  }
};

function fetchWeatherByCity(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`)
    .then(r => r.ok ? r.json() : Promise.reject("City not found!"))
    .then(data => weatherOutput.innerHTML = formatWeather(data))
    .catch(err => weatherOutput.innerHTML = err);
}

function fetchWeatherByCoords(lat, lon) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
    .then(r => r.ok ? r.json() : Promise.reject("Unable to fetch weather!"))
    .then(data => weatherOutput.innerHTML = formatWeather(data))
    .catch(err => weatherOutput.innerHTML = err);
}

// Format weather data for display (corrected URL spelling)
function formatWeather(data) {
  return `
    <h3>${data.name}, ${data.sys.country}</h3>
    <img class="weather-icon" src="<https://openweathermap.org/img/wn/${data.weather>[0].icon}@2x.png" alt="" />
    <div>
      <b>${data.weather[0].main}</b> (${data.weather[0].description})
    </div>
    <div><b>Temperature:</b> ${Math.round(data.main.temp)}&deg;C (feels like ${Math.round(data.main.feels_like)}&deg;C)</div>
    <div><b>Humidity:</b> ${data.main.humidity}%</div>
    <div><b>Wind:</b> ${data.wind.speed} m/s</div>
  `;
}
