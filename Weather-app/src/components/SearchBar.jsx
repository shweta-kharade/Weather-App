import React, { useState } from 'react';

const SearchBar = ({ fetchWeather, loading }) => {
  const [city, setCity] = useState('');

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeather(city.trim());
      setCity('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="flex flex-col sm:flex-row justify-center items-stretch gap-3 mb-2">
        <div className="relative grow">
          <input
            type="text"
            className="w-full h-14 text-base sm:text-xl font-medium rounded-2xl border-2 border-amber-300/80 bg-white/80 backdrop-blur-sm pl-5 pr-12 shadow-md focus:ring-4 focus:ring-amber-200 focus:border-amber-400 focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            placeholder="🌍 Search city... e.g., London, Tokyo, New York"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={loading}
          />
          {city && !loading && (
            <button
              onClick={() => setCity('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl font-bold transition-colors"
              aria-label="clear"
            >
              ✕
            </button>
          )}
        </div>
        <button
          className={`bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-base sm:text-lg px-6 md:px-8 py-3 rounded-2xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-amber-500 disabled:hover:to-orange-500 ${
            !city.trim() || loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'
          }`}
          onClick={handleSearch}
          disabled={!city.trim() || loading}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <span>🔍</span>
          )}
          Search
        </button>
      </div>
      <p className="text-xs text-gray-600 text-center mt-1">
        ✨ Try: Paris, Dubai, Mumbai, Cairo
      </p>
    </div>
  );
};

export default SearchBar;