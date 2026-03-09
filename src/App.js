import './App.css';
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherData from './components/WeatherDisplay';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const API_KEY = "82a7570434ea65c4a36d563f3e36b218"
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?&q="

  const[weatherData,setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const checkWeather = async(city) => {
    setError("");
    try{
      const response = await fetch(`${BASE_URL}${city}&appid=${API_KEY}&units=metric`);
      if(!response.ok){
        if(response.status === 404){
          setError("City not found. Please try again!!")
        }else{
          setError("Something went wrong. Please try later!!")
        }
        setWeatherData(null);
        return;
      }
      const data = await response.json();
      setWeatherData(data);
    }catch(err){
      console.error("Fetch Error", err);
      setError("Failed to fetch weather data. Check your internet connection and try again later!!");
      setWeatherData(null);
    }

  }
  return (
    <div className="App">
      <Header />
      <SearchBar onSearch={checkWeather} />
      {error && <p className="error-message">{error}</p>}
      {weatherData && <WeatherData weather={weatherData}/>}
      <Footer />
    </div>
  );
}

export default App;
