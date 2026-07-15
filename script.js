async function getWeather() {
  
  let city = document.getElementById("city").value.trim();

    let apiKey = "fe193bf5ebb0a2069ce9554c94e3ff9b";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        let response = await fetch(url);


        if(!response.ok){
            throw new Error("City not found");
        }

        let data = await response.json();

        document.getElementById("weather").innerHTML = `
            <h2>${data.name}</h2>
          <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <p>Temperature : ${data.main.temp} °C</p>

            <p>Humidity : ${data.main.humidity}%</p>

            <p>Wind Speed : ${data.wind.speed} m/s</p>

            <p>Weather : ${data.weather[0].description}</p>
        `;

    }

    catch(error){

        document.getElementById("weather").innerHTML =
        "<h3>City not found. Please enter a valid city name.</h3>";

    }

}
document.getElementById("city").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});