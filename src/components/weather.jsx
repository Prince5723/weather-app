import React, { useState, useEffect } from 'react';
import { Search, MapPin, Thermometer, Droplets, Wind, Eye, Sun, Cloud, CloudRain, CloudSnow, Zap } from 'lucide-react';

const WeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [city, setCity] = useState('London');
  const [inputCity, setInputCity] = useState('');

const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async (cityName) => {
    if (!apiKey || apiKey === 'YOUR_OPENWEATHER_API_KEY') {
      setError('Please add your OpenWeather API key to use this feature');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      setWeather(data);
      setCity(cityName);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (inputCity.trim()) {
      fetchWeather(inputCity.trim());
      setInputCity('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getWeatherIcon = (main, description) => {
    const iconProps = { size: 64, className: "text-white drop-shadow-lg" };
    
    switch (main.toLowerCase()) {
      case 'clear':
        return <Sun {...iconProps} className="text-yellow-300 drop-shadow-lg" />;
      case 'clouds':
        return <Cloud {...iconProps} />;
      case 'rain':
      case 'drizzle':
        return <CloudRain {...iconProps} className="text-blue-300 drop-shadow-lg" />;
      case 'snow':
        return <CloudSnow {...iconProps} className="text-blue-100 drop-shadow-lg" />;
      case 'thunderstorm':
        return <Zap {...iconProps} className="text-purple-300 drop-shadow-lg" />;
      default:
        return <Sun {...iconProps} />;
    }
  };

  const getBackgroundGradient = () => {
    if (!weather) return 'from-blue-400 via-purple-500 to-purple-600';
    
    const main = weather.weather[0].main.toLowerCase();
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;
    
    if (isNight) {
      return 'from-gray-900 via-purple-900 to-violet-900';
    }
    
    switch (main) {
      case 'clear':
        return 'from-orange-400 via-pink-400 to-red-400';
      case 'clouds':
        return 'from-gray-400 via-gray-500 to-gray-600';
      case 'rain':
      case 'drizzle':
        return 'from-gray-600 via-blue-600 to-blue-700';
      case 'snow':
        return 'from-blue-200 via-blue-300 to-blue-400';
      case 'thunderstorm':
        return 'from-gray-800 via-purple-800 to-black';
      default:
        return 'from-blue-400 via-purple-500 to-purple-600';
    }
  };

  useEffect(() => {
    // fetchWeather(city);
  }, []);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} p-4 transition-all duration-1000 ease-in-out`}>
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Weather App
          </h1>
          <p className="text-white/80 drop-shadow">Get weather information on your fingertips</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for a city..."
              className="w-full px-4 py-3 pl-12 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70" size={20} />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl px-4 py-2 text-white transition-all duration-300 hover:scale-105"
            >
              Search
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/20 backdrop-blur-md border border-red-300/30 rounded-2xl p-4 mb-6 text-white text-center">
            <p>{error}</p>
            {error.includes('API key') && (
              <p className="text-sm mt-2 text-white/80">
                Get your free API key from{' '}
                <a href="https://openweathermap.org/api" className="underline hover:text-white">
                  OpenWeatherMap
                </a>
              </p>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white">Loading weather data...</p>
          </div>
        )}

        {/* Weather Card */}
        {weather && !loading && (
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/30 transform hover:scale-105 transition-all duration-300">
            {/* Location */}
            <div className="flex items-center justify-center mb-6">
              <MapPin className="text-white/80 mr-2" size={20} />
              <h2 className="text-2xl font-semibold text-white">
                {weather.name}, {weather.sys.country}
              </h2>
            </div>

            {/* Main Weather Info */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {getWeatherIcon(weather.weather[0].main, weather.weather[0].description)}
              </div>
              <div className="text-6xl font-bold text-white mb-2 drop-shadow-lg">
                {Math.round(weather.main.temp)}°
              </div>
              <p className="text-xl text-white/90 capitalize drop-shadow">
                {weather.weather[0].description}
              </p>
              <p className="text-white/70 mt-1">
                Feels like {Math.round(weather.main.feels_like)}°
              </p>
            </div>

            {/* Weather Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                <Thermometer className="text-white/80 mx-auto mb-2" size={24} />
                <p className="text-white/70 text-sm">Min / Max</p>
                <p className="text-white font-semibold">
                  {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                <Droplets className="text-white/80 mx-auto mb-2" size={24} />
                <p className="text-white/70 text-sm">Humidity</p>
                <p className="text-white font-semibold">{weather.main.humidity}%</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                <Wind className="text-white/80 mx-auto mb-2" size={24} />
                <p className="text-white/70 text-sm">Wind Speed</p>
                <p className="text-white font-semibold">{weather.wind.speed} m/s</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                <Eye className="text-white/80 mx-auto mb-2" size={24} />
                <p className="text-white/70 text-sm">Visibility</p>
                <p className="text-white font-semibold">
                  {weather.visibility ? `${weather.visibility / 1000} km` : 'N/A'}
                </p>
              </div>
            </div>

            {/* Last Updated */}
            <div className="text-center mt-6 pt-4 border-t border-white/20">
              <p className="text-white/60 text-sm">
                Last updated: {new Date().toLocaleTimeString()}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;