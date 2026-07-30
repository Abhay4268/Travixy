import React, { useEffect, useState } from "react";
import axios from "axios";

const Weather = () => {

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {

          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=342e320bcc9d0a438de6abf9e54bb13c`
          );

          setWeather(response.data);

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      },

      (error) => {

        console.log(error);

        setLoading(false);

      }

    );

  }, []);

  if (loading) {
    return (
      <h2 className="text-center text-xl mt-10">
        Loading Weather...
      </h2>
    );
  }

  if (!weather) {
    return (
      <h2 className="text-center text-red-500 mt-10">
        Weather data not found.
      </h2>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-md mx-auto mt-10">

      <h2 className="text-2xl font-bold text-center mb-5">
        🌦️ Live Weather
      </h2>

      <div className="space-y-3 text-lg">

        <p>
          📍 <strong>City:</strong> {weather.name}
        </p>

        <p>
          🌡️ <strong>Temperature:</strong> {weather.main.temp} °C
        </p>

        <p>
          ☁️ <strong>Weather:</strong> {weather.weather[0].main}
        </p>

        <p>
          💧 <strong>Humidity:</strong> {weather.main.humidity}%
        </p>

        <p>
          💨 <strong>Wind Speed:</strong> {weather.wind.speed} m/s
        </p>

      </div>

    </div>
  );

};

export default Weather;