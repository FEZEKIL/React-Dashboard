import { useState, useEffect } from 'react';
import axios from 'axios';
import type { WeatherData, WeatherError } from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const useWeather = (city: string) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!city.trim()) {
      setWeather(null);
      setError(null);
      return;
    }

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get<WeatherData>(BASE_URL, {
          params: {
            q: city,
            appid: API_KEY,
            units: 'metric',
          },
        });

        setWeather(response.data);
      } catch (err) {
        if (axios.isAxiosError(err) && err.response) {
          const weatherError = err.response.data as WeatherError;
          setError(weatherError.message || 'Failed to fetch weather data');
        } else {
          setError('Network error occurred');
        }
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchWeather, 500); // Debounce API calls

    return () => clearTimeout(debounceTimer);
  }, [city]);

  return { weather, loading, error };
};
