export interface WeatherCondition {
  text: string;
  type: 'clear' | 'clouds' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm' | 'unknown';
}

export interface CurrentWeather {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  pressure: number;
  is_day: boolean;
  condition: WeatherCondition;
}

export interface DailyForecast {
  date: string;
  max_temp: number;
  min_temp: number;
  condition: WeatherCondition;
}

export interface WeatherData {
  location: {
    name: string;
    country: string;
  };
  current: CurrentWeather;
  forecast: DailyForecast[];
}
