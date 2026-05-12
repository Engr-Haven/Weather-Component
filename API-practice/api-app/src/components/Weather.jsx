import React, { useState, useEffect, useRef } from "react";

function Weather() {
  const [cityName, setCityName] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const inputRef = useRef(null);

  //   This hook perform a default work for the city on the app >>>
  useEffect(() => {
    async function defaultCityWeather() {
      setLoading(true);
      setError(null);
      try {
        const API_KEY = import.meta.env.VITE_API_KEY;
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=Lagos&appid=${API_KEY}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }

        const data = await response.json();
        setWeatherData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    defaultCityWeather();
  }, []);

  //   The onChange handler for input field >>>
  const handleCityChange = (e) => {
    setCityName(e.target.value);
  };

  //   The function that fetches data when user submits the form >>>
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cityName.trim()) return;

    const API_KEY = import.meta.env.VITE_API_KEY;

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`,
      );

      if (!response.ok) {
        throw new Error("City not found or API error");
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    setCityName("");
    inputRef.current.focus();
  };

  return (
    <div className="bg-gray-100 p-8 w-max h-max m-auto mt-10 border-purple-400 rounded-lg shadow-lg">
      <div>
        <h2 className="text-2xl text-purple-800 font-bold">Weather Report</h2>
        <p className="text-sm text-text">
          Input your city below to check your city's weather report.
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="cityname"
          className="text-sm text-blue-600 mt-8 font-semibold"
        >
          Enter your City:
        </label>
        <input
          type="text"
          value={cityName}
          id="cityname"
          placeholder="city"
          onChange={handleCityChange}
          ref={inputRef}
          autoFocus
          className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 bg-white"
        />
        <div className="mt-4">
          <button
            type="submit"
            disabled={loading}
            className="m-0 p-3 bg-purple-500 text-sm text-white rounded-lg hover:bg-purple-600 cursor-pointer"
          >
            Check Weather
          </button>
        </div>
      </form>
      <div className="p-4 m-auto mt-8 bg-white rounded-lg drop-shadow-lg">
        {loading ? (
          <p className="text-blue-700 font-semibold">Loading....</p>
        ) : error ? (
          <p className="text-red-700 font-medium">{error}</p>
        ) : weatherData ? (
          <div>
            <p>City: {weatherData.name}</p>
            <p>Temperature: {weatherData.main.temp}°C</p>
            <p>Humidity: {weatherData.main.humidity}%</p>
            <p>Description: {weatherData.weather[0].description}</p>
          </div>
        ) : (
          error && <p className="text-red-700 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}

export default Weather;
