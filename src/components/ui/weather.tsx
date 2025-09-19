import { useEffect, useState } from "react";
import axios from "axios";

interface WeatherData {
  temp: number;
  description: string;
  city: string;
}

const Weather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = "3f642e58e3db96006e43164889bc9c04"; // Replace with your key or env variable

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
          );

          const data = response.data;
          setWeather({
            temp: data.main.temp,
            description: data.weather[0].description,
            city: data.name,
          });
        } catch (err) {
          console.error(err);
          setError("Failed to fetch weather data.");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error(err);
        setError("Permission denied for location access.");
        setLoading(false);
      }
    );
  }, []);

  if (loading) return <p>Loading weather...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!weather) return null;

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <h2 className="text-lg font-bold">Weather in {weather.city}</h2>
      <p className="text-gray-700">{weather.description}</p>
      <p className="text-gray-900 font-semibold">{weather.temp}°C</p>
    </div>
  );
};

export default Weather;
