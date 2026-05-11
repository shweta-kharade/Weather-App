import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const App = () => {
  //weather-api-key: 9596542ae9bdfbb79e29548f4f64b8c0

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    let cityHistory = localStorage.getItem('cityHistory');
    if (cityHistory) {
      setHistory(JSON.parse(cityHistory));
    } else {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cityHistory', JSON.stringify(history));
  }, [history]);

  async function fetchWeather(city) {
    if (!city.trim()) return;
    
    try {
      setLoading(true);
      setError(null);

      const API_KEY = "9596542ae9bdfbb79e29548f4f64b8c0";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found! Please check the spelling.");
        }
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      setWeather(data);
      
      // Add to history (avoid duplicates)
      setHistory(prev => {
        const filtered = prev.filter(c => c.toLowerCase() !== city.toLowerCase());
        return [city, ...filtered].slice(0, 7);
      });
      
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('cityHistory');
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-blue-100 via-indigo-50 to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/30 backdrop-blur-md rounded-[2.5rem] shadow-2xl p-6 md:p-8 border border-white/40 transition-all duration-300 hover:shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-black bg-linear-to-r from-amber-700 via-orange-600 to-amber-500 bg-clip-text text-transparent drop-shadow-md mb-2">
            WeatherWise
          </h1>
          <p className="text-gray-700 font-medium text-sm md:text-base">
            Real-time forecasts · Global coverage
          </p>
        </div>

        <SearchBar fetchWeather={fetchWeather} loading={loading} />

        {loading && (
          <div className="flex flex-col items-center justify-center mt-8 gap-3">
            <div className="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
            <p className="text-amber-800 font-medium animate-pulse">
              Fetching live weather data...
            </p>
          </div>
        )}

        {error && (
          <div className="mt-6 max-w-md mx-auto bg-red-100 border-l-8 border-red-500 text-red-800 p-4 rounded-2xl shadow-md flex items-start gap-3 animate-shake">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="font-bold text-sm md:text-base">Oops!</p>
              <p className="text-xs md:text-sm">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-700 font-bold hover:text-red-900 transition-colors"
            >
              ✕
            </button>
          </div>
        )}

        <WeatherCard weather={weather} />

        {history.length > 0 && (
          <div className="mt-10 w-full max-w-md mx-auto">
            <div className="flex justify-between items-center border-b-2 border-amber-200 pb-2 mb-3">
              <h3 className="text-lg md:text-xl font-semibold flex items-center gap-2 text-gray-800">
                <span>🕒</span> Recent Searches
              </h3>
              <button
                onClick={clearHistory}
                className="text-xs bg-gray-200/70 hover:bg-red-100 px-3 py-1 rounded-full transition-all text-gray-700 hover:text-red-600"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1 custom-scrollbar">
              {history.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => fetchWeather(item)}
                  className="bg-white/70 backdrop-blur-sm hover:bg-amber-100 px-4 py-2 rounded-full shadow-sm text-sm font-medium text-gray-800 border border-amber-200 flex items-center gap-1 transition-all hover:translate-x-1 hover:shadow-md"
                >
                  <span>📍</span> {item}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-gray-500 mt-2 text-center">
              Click any city to reload weather
            </p>
          </div>
        )}

        <div className="text-center text-xs text-gray-500 mt-8 pt-4 border-t border-gray-300/40">
          🌤️ Data by OpenWeatherMap · Real-time conditions · {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
};

export default App;