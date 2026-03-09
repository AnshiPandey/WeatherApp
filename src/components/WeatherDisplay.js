import React from "react";

function WeatherData({weather}){
    let weatherIconScr = "";
    const WeatherCondition = weather.weather[0].main.toLowerCase();

    if(WeatherCondition.includes("rain")){
        weatherIconScr = "./images/rain.jpg"
    }else if(WeatherCondition.includes("clouds")){
        weatherIconScr = "./images/cloud.avif"
    }else if(WeatherCondition.includes("clear")){
        weatherIconScr = "./images/clear.avif"
    }else if(WeatherCondition.includes("snow")){
        weatherIconScr = "./images/snow.jpg"
    }else if(WeatherCondition.includes("mist")){
        weatherIconScr = "./images/mist.jpg"
    }else if(WeatherCondition.includes("drizzle")){
        weatherIconScr = "./images/drizzle.jpg"
    }else{
        weatherIconScr = "./images/default.jpg"
    }

    return(
        <div className="weather">
            <h1 className="city">{weather.name.toUpperCase()}</h1>
            <img src={weatherIconScr} className="weather-icon" alt={weather.weather[0].description}/>
            <h2 className="temp">Temperature: {weather.main.temp}°C</h2>

            <div>
                <img className="humidity" src="./images/humidity.jpg"/>
                <p className="extra-info">Humidity: {weather.main.humidity}%</p>
                <p className="extra-info">Pressure: {weather.main.pressure}hPa</p>
                <p className="extra-info">Sea-level pressure: {weather.main.sea_level}hPa</p>
                <p className="extra-info">Ground-level pressure: {weather.main.grnd_level}hPa</p>
            </div>
        </div>
    )
}

export default WeatherData;