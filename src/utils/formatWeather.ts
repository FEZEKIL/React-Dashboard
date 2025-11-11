import type { WeatherData } from '../types/weather';

export const formatTemperature = (temp: number, unit: 'C' | 'F' = 'C'): string => {
  const roundedTemp = Math.round(temp);
  return unit === 'C' ? `${roundedTemp}°C` : `${Math.round((temp * 9) / 5 + 32)}°F`;
};

export const formatWindSpeed = (speed: number): string => {
  return `${Math.round(speed * 3.6)} km/h`; // Convert m/s to km/h
};

export const formatVisibility = (visibility: number): string => {
  return `${(visibility / 1000).toFixed(1)} km`;
};

export const formatPressure = (pressure: number): string => {
  return `${pressure} hPa`;
};

export const getWeatherIcon = (iconCode: string): string => {
  return `/icons/${iconCode}.svg`;
};

export const getBackgroundImage = (weatherMain: string): string => {
  const backgrounds: { [key: string]: string } = {
    Clear: 'clear.jpg',
    Clouds: 'clouds.jpg',
    Rain: 'rain.jpg',
    Snow: 'snow.jpg',
    Thunderstorm: 'thunderstorm.jpg',
    Drizzle: 'drizzle.jpg',
    Mist: 'mist.jpg',
    Fog: 'fog.jpg',
    Haze: 'haze.jpg',
  };
  return `/backgrounds/${backgrounds[weatherMain] || 'default.jpg'}`;
};

export const getTimeFromUnix = (unixTime: number, timezone: number): string => {
  const date = new Date((unixTime + timezone) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};
