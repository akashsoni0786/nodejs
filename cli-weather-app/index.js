import axios from "axios";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter city name: ", function(city) {
  const apiKey = "474e18249ba189e2283ab19e44f85adb";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  axios.get(apiUrl)
    .then(response => {
      const weatherData = response.data;
      console.log(`Weather in ${city}:`);
      console.log(`Temperature: ${weatherData.main.temp}°C`);
      console.log(`Description: ${weatherData.weather[0].description}`);
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
    });
    rl.close();
});