const inputbox=document.querySelector(".input-box");
const searchbtn=document.querySelector("#searchbtn");
const weather_img=document.querySelector(".weather-image");
const temperature=document.querySelector(".temperature");
const discription=document.querySelector(".discription");
const humidity=document.querySelector("#humidity");
const wind_speed=document.querySelector("#wind-speed");
const s=document.querySelector("#city");
async function checkWeather(city){
    const api_key="8b1e1724a4d838bedf743630afc3b461";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
    const response= await fetch(url);
    const weather_data=await response.json();
    console.log(weather_data);
    if(weather_data.cod=="404"){
        weather_img.src="images/404.jpeg";
        temperature.innerHTML=""
        
        discription.innerHTML="City not found";
        humidity.innerHTML=""
        wind_speed.innerHTML=""
        return;
    }
    temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;
    discription.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML=`${weather_data.main.humidity}%`;
    wind_speed.innerHTML=`${weather_data.wind.speed*3.6}km/H`;
    switch (weather_data.weather[0].main) {
            case "Rain":
            case "Drizzle":
                weather_img.src = "images/rainy.jpeg";
                break;

            case "Clouds":
                weather_img.src = "images/cloudy.jpeg";
                break;

            case "Clear":
                weather_img.src = "images/sunny.jpeg";
                break;

            case "Mist":
            case "Haze":
            case "Fog":
            case "Smoke":
                weather_img.src = "images/mist.jpeg";
                break;

            case "Snow":
                weather_img.src = "images/snow.jpeg";
                break;

            case "Thunderstorm":
                weather_img.src = "images/thunder.jpeg";
                break;

            default:
                weather_img.src = "images/cloudy.jpeg";
        }
    } 

searchbtn.addEventListener("click",() =>{
    if(inputbox.value.trim() !==""){
        checkWeather(inputbox.value.trim());
    }
}
)

s.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && inputbox.value.trim() !== "") {
    checkWeather(inputbox.value.trim());
  }
}
)