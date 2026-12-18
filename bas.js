
async function getuser() {

    let city = document.getElementById("input").value;


    if (!city.trim()) {
        document.getElementById("error").textContent =
            "Please enter a city";
        document.getElementById("output").textContent = "";
        return;
    }

    try {
        document.getElementById("error").textContent = "Loading...";
        document.getElementById("output").textContent = "";


        let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        let response = await fetch(url);
        let data = await response.json();
        if (data.results && data.results.length > 0) {

            let latitude = data.results[0].latitude;
            let longitude = data.results[0].longitude;

            let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

            let weatherResponse = await fetch(weatherUrl);
            let weatherData = await weatherResponse.json();

            let temperature = weatherData.current.temperature_2m;
            let humidity = weatherData.current.relative_humidity_2m;
            let windSpeed = weatherData.current.wind_speed_10m;
            let weatherCode = weatherData.current.weather_code;

            let condition = "";

            if (weatherCode === 0) {
                condition = "Clear Sky";
            }
            else if (weatherCode <= 3) {
                condition = "Cloudy";
            }
            else if (weatherCode === 45 || weatherCode === 48) {
                condition = "Fog";
            }
            else if (weatherCode >= 51 && weatherCode <= 67) {
                condition = "Rain";
            }
            else if (weatherCode >= 71 && weatherCode <= 77) {
                condition = "Snow";
            }
            else if (weatherCode >= 80 && weatherCode <= 82) {
                condition = "Rain Showers";
            }
            else if (weatherCode >= 95) {
                condition = "Thunderstorm";
            }
            else {
                condition = "Unknown";
            }

            // Step 6: Weather icon
            let icon = "";

            if (condition === "Clear Sky") {
                icon = "☀️";
            }
            else if (condition === "Cloudy") {
                icon = "☁️";
            }
            else if (condition === "Fog") {
                icon = "🌫️";
            }
            else if (condition === "Rain" || condition === "Rain Showers") {
                icon = "🌧️";
            }
            else if (condition === "Snow") {
                icon = "❄️";
            }
            else if (condition === "Thunderstorm") {
                icon = "⛈️";
            }
            else {
                icon = "🌍";
            }

            // Step 7: Display results
            document.getElementById("output").textContent =
                `City: ${data.results[0].name}
                 Temperature: ${temperature} °C
                 Humidity: ${humidity}%
                 Wind Speed: ${windSpeed} km/h
                 Weather: ${icon} ${condition}`;

            document.getElementById("error").textContent = "";

        } else {
            document.getElementById("error").textContent =
                "City not found";
        }

    } catch (error) {
        document.getElementById("error").textContent =
            "Something went wrong. Please try again.";

        console.log(error);
    }
}


document.getElementById("search").addEventListener("click", getuser);
