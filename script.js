const api={
    base: " https://api.openweathermap.org/data/2.5/",
    key: "ff6bb316ee01463bd7094eebe488ab6f",
}

let weather = {};
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const app_container = document.getElementById("app_container");
const weather_location = document.getElementById("location");
const temperature_current = document.getElementById("temperature_current");
const _weather = document.getElementById("weather");
const weather_icon = document.getElementById("weather_icon");

document.addEventListener("readystatechange",(e)=>{
    if(e.target.readyState === "complete"){
    console.log("ready");
     firstCall();
    AddSearchListner();
    }
})

function AddSearchListner(){
    let location_input = document.getElementById("location_input");
    location_input.addEventListener("keypress",(e)=>{
     if(e.key==="Enter"){
       getWeatherData( location_input.value);
     }
    });
}
function getWeatherData(city){
    fetch(
    `${api.base}weather?q=${city}&units=metric&appid=${api.key}`
    ).then((res)=>res.json())
    .then((result)=>{
    weather = { ...result };
    fill_data(weather);
    console.log(result);
    });
};

function fill_data(weather){
    weather_location.textContent = weather.name + " , "+ weather.sys.country;
    temperature_current.textContent = Math.round(weather.main.temp)+"°C";
    _weather.textContent = weather.weather[0].main;
    humidity.textContent = weather.main.humidity + " %";
    wind.textContent = weather.wind.speed + " km/h";

    if(weather.weather[0].main == "Clouds"){
    weather_icon.src = "images/cloudy.svg"
    }
    else if(weather.weather[0].main == "Clear"){
    weather_icon.src = "images/day.svg"
    }
    else if(weather.weather[0].main == "Rain"){
    weather_icon.src = "images/rainy-6.svg"
    }
    else if(weather.weather[0].main == "Drizzle"){
    weather_icon.src = "images/rainy-3.svg"
    }
    else if(weather.weather[0].main == "Mist"){
    weather_icon.src = "images/cloudy-day-1.svg"
    }
};

const button = document.getElementById("dark_mode");

function toggle(){
    document.querySelector(".App").classList.toggle("dark");
}
button.addEventListener("click", toggle);

function firstCall(){
if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(function(position){
        const lati = position.coords.latitude;
        const long = position.coords.longitude;
        const apikey = "";

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${long}&appid=${api.key}&units=metric`;
        fetch(url).then(response => response.json())
        .then(data => {
        console.log(data);
        getWeatherData(data.name);
        })
    })
}
};



















