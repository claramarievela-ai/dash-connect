// Dog Image Fetcher

async function getDogImage() {
  try {
    let response = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("dog-output");
    output.innerHTML = `<img src="${data.message}" alt="Random Dog Image" />`;
  } catch (error) {
    console.log("Error:", error);
  }
}

//

// Cat Image Fetcher

async function getCatImage() {
  try {
    let response = await fetch("https://api.thecatapi.com/v1/images/search");
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("cat-output");
    output.innerHTML = `<img src="${data[0].url}" alt="Random Cat Image" />`;
  } catch (error) {
    console.log("Error:", error);
  }
}

// Joke Fetcher

async function getJoke() {
  try {
    let response = await fetch(
      "https://official-joke-api.appspot.com/random_joke",
    );
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("joke-output");
    output.innerHTML = `<p><strong>${data.setup}</strong></p>
                        <p>${data.punchline}</p>`;
  } catch (error) {
    console.log("Error:", error);
  }
}

// GitHub User Fetcher

async function getGitHubUser() {
  try {
    let response = await fetch("https://api.github.com/users/github");
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("github-output");
    output.innerHTML = `
      <img src="${data.avatar_url}" alt="GitHub Avatar" />
      <p><strong>${data.name}</strong></p>
      <p>Followers: ${data.followers}</p>
    `;
  } catch (error) {
    console.log("Error:", error);
  }
}

// Exchange Rate Fetcher

async function getExchangeRates() {
  try {
    let response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/USD",
    );
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("currency-output");
    output.innerHTML = `
    <p>1 USD = ${data.rates.EUR} EUR</p>
    <p>1 USD = ${data.rates.GBP} GBP</p>
    <p>1 USD = ${data.rates.JPY} JPY</p>
    <p>1 USD = ${data.rates.CAD} CAD</p>
    `;
  } catch (error) {
    console.log("Error:", error);
  }
}

// Weather Fetcher

async function getWeather() {
  try {
    let response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current_weather=true",
    );
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("weather-output");
    output.innerHTML = `
      <p>📍 New York City</p>
      <p>🌡️ Temperature: ${data.current_weather.temperature}°C</p>
      <p>💨 Wind Speed: ${data.current_weather.windspeed} km/h</p>
    `;
  } catch (error) {
    console.log("Error:", error);
  }
}

// Movies Fetcher

async function getMovies() {
  try {
    let response = await fetch(
      "https://api.themoviedb.org/3/trending/movie/week?api_key=0ca0b7bca222ccb5aeee16a5e7201c96",
    );
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("movies-output");
    output.innerHTML = data.results
      .slice(0, 3)
      .map(
        (movie) => `
      <p>🎬 ${movie.title}</p>
    `,
      )
      .join("");
  } catch (error) {
    console.log("Error:", error);
  }
}

// Public Holiday Fetcher

async function getPublicApiInfo() {
  try {
    let response = await fetch(
      "https://date.nager.at/api/v3/PublicHolidays/2026/US",
    );
    let data = await response.json();
    console.log("Data:", data);
    let output = document.getElementById("publicapi-output");
    output.innerHTML = data
      .slice(0, 5)
      .map(
        (holiday) => `
      <p>📅 ${holiday.date} — ${holiday.localName}</p>
        `,
      )
      .join("");
  } catch (error) {
    console.log("Error:", error);
  }
}
