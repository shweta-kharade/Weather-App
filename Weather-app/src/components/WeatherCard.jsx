import React from 'react';

function WeatherCard({ weather }) {
  if (!weather) {
    return (
      <div className="flex flex-col items-center justify-center mt-8 bg-white/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-md mx-auto shadow-xl border border-white/50">
        <div className="text-6xl mb-4">🌈</div>
        <h2 className="text-xl md:text-2xl font-semibold text-gray-700 text-center">
          Search for a city 📍
        </h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base text-center">
          Get current weather conditions instantly
        </p>
      </div>
    );
  }

  const temp = weather.main?.temp ? Math.round(weather.main.temp) : '—';
  const feelsLike = weather.main?.feels_like ? Math.round(weather.main.feels_like) : null;
  const weatherMain = weather.weather?.[0]?.main || 'Clear';
  const weatherDesc = weather.weather?.[0]?.description || '';
  const humidity = weather.main?.humidity || 0;
  const windSpeed = weather.wind?.speed ? (weather.wind.speed * 3.6).toFixed(1) : 0;
  const visibility = weather.visibility ? (weather.visibility / 1000).toFixed(1) : '—';
  const pressure = weather.main?.pressure || '—';
  const iconCode = weather.weather?.[0]?.icon || '01d';
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // Dynamic background based on weather condition
  let bgGradient = "from-amber-300/90 to-orange-200/90";
  let textColor = "text-gray-900";
  
  if (weatherMain.toLowerCase().includes('rain')) {
    bgGradient = "from-slate-500/90 to-gray-600/90";
    textColor = "text-white";
  } else if (weatherMain.toLowerCase().includes('cloud')) {
    bgGradient = "from-gray-300/90 to-blue-200/90";
  } else if (weatherMain.toLowerCase().includes('clear')) {
    bgGradient = "from-sky-300/90 to-amber-200/90";
  } else if (weatherMain.toLowerCase().includes('snow')) {
    bgGradient = "from-blue-100/90 to-white/90";
  }

  return (
    <div className={`w-full max-w-md mx-auto mt-8 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-1 bg-linear-to-br ${bgGradient} backdrop-blur-sm border border-white/40`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className={`text-2xl md:text-3xl font-extrabold tracking-tight drop-shadow-sm ${textColor}`}>
              {weather.name}
            </h2>
            <p className={`text-sm font-medium opacity-80 ${textColor}`}>
              {weather.sys?.country}
            </p>
          </div>
          <img src={iconUrl} alt={weatherMain} className="w-16 h-16 md:w-20 md:h-20 -mt-2 drop-shadow-lg" />
        </div>
        
        <p className={`text-base md:text-lg capitalize italic opacity-85 mb-3 ${textColor}`}>
          {weatherDesc}
        </p>
        
        <div className="flex items-baseline justify-center gap-1 my-4">
          <span className={`text-6xl md:text-7xl font-black ${textColor}`}>
            {temp}
          </span>
          <span className={`text-2xl md:text-3xl font-semibold ${textColor}`}>
            °C
          </span>
        </div>
        
        {feelsLike && (
          <p className={`text-sm opacity-75 text-center ${textColor}`}>
            Feels like {feelsLike}°C
          </p>
        )}
        
        <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/30">
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl">💧</span>
            <p className={`font-bold text-lg md:text-xl ${textColor}`}>
              {humidity}%
            </p>
            <p className={`text-xs uppercase tracking-wide opacity-75 ${textColor}`}>
              Humidity
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl">🌬️</span>
            <p className={`font-bold text-lg md:text-xl ${textColor}`}>
              {windSpeed}
            </p>
            <p className={`text-xs uppercase tracking-wide opacity-75 ${textColor}`}>
              Wind (km/h)
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl">👁️</span>
            <p className={`font-bold text-lg md:text-xl ${textColor}`}>
              {visibility}
            </p>
            <p className={`text-xs uppercase tracking-wide opacity-75 ${textColor}`}>
              Visibility (km)
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-2xl md:text-3xl">🌡️</span>
            <p className={`font-bold text-lg md:text-xl ${textColor}`}>
              {pressure}
            </p>
            <p className={`text-xs uppercase tracking-wide opacity-75 ${textColor}`}>
              Pressure (hPa)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;