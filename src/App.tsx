import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastCard } from './components/ForecastCard';
import { WeatherBackground } from './components/WeatherBackground';
import { WeatherData } from './types';
import { Loader2, CloudOff } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSearched, setLastSearched] = useState<string>('London');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load last searched city and recent searches from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lastSearchedCity');
    const savedRecents = localStorage.getItem('recentSearches');
    
    if (savedRecents) {
      try {
        setRecentSearches(JSON.parse(savedRecents));
      } catch (e) {
        console.error('Failed to parse recent searches');
      }
    }

    if (saved) {
      setLastSearched(saved);
      fetchWeather(saved);
    } else {
      fetchWeather('London');
    }
  }, []);

  const updateRecentSearches = (city: string) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(c => c.toLowerCase() !== city.toLowerCase());
      const updated = [city, ...filtered].slice(0, 3);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });
  };

  const fetchWeather = async (city: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch weather data');
      }
      
      setWeatherData(data);
      setLastSearched(data.location.name);
      localStorage.setItem('lastSearchedCity', data.location.name);
      updateRecentSearches(data.location.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`);
          const data = await response.json();
          
          if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch weather data');
          }
          
          setWeatherData(data);
          if (data.location.name !== 'Current Location') {
            setLastSearched(data.location.name);
            localStorage.setItem('lastSearchedCity', data.location.name);
            updateRecentSearches(data.location.name);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'An unknown error occurred');
        } finally {
          setIsLoading(false);
        }
      },
      (err) => {
        setError('Unable to retrieve your location. Please search manually.');
        setIsLoading(false);
      }
    );
  };

  return (
    <>
      <WeatherBackground 
        condition={weatherData?.current?.condition} 
        isDay={weatherData?.current?.is_day} 
      />
      <div className="min-h-screen w-full flex flex-col items-center py-4 px-4 sm:px-6 lg:px-8 overflow-x-hidden relative z-10">
        <div className="w-full max-w-5xl mx-auto flex flex-col h-full">
          
          {/* Header / Search */}
          <header className="w-full mb-4 z-10">
            <SearchBar 
              onSearch={fetchWeather} 
              onLocationRequest={fetchWeatherByLocation}
              isLoading={isLoading}
              recentSearches={recentSearches}
              onRecentSelect={fetchWeather}
            />
          </header>

          {/* Main Content Area */}
          <main className="flex-1 w-full flex flex-col items-center justify-center min-h-[300px]">
            <AnimatePresence mode="wait">
              {isLoading && !weatherData ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-white/80"
                >
                  <Loader2 className="w-12 h-12 animate-spin mb-4" />
                  <p className="text-lg font-medium tracking-wide">Fetching weather...</p>
                </motion.div>
              ) : error ? (
                <motion.div 
                  key="error"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center text-white/90 bg-red-500/20 backdrop-blur-xl p-8 rounded-3xl border border-red-500/30 max-w-md text-center shadow-2xl"
                >
                  <CloudOff className="w-16 h-16 mb-4 text-red-300" />
                  <h3 className="text-2xl font-semibold mb-2">Oops!</h3>
                  <p className="text-white/80">{error}</p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fetchWeather(lastSearched)}
                    className="mt-6 px-8 py-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors font-medium shadow-lg"
                  >
                    Try Again
                  </motion.button>
                </motion.div>
              ) : weatherData ? (
                <motion.div 
                  key="weather"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isLoading ? 0.5 : 1, scale: isLoading ? 0.98 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <CurrentWeather data={weatherData} />
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="w-full mt-6"
                  >
                    <h3 className="text-white/90 text-lg font-semibold mb-4 px-2 tracking-wide drop-shadow-sm">7-Day Forecast</h3>
                    <motion.div 
                      variants={listVariants}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3"
                    >
                      {weatherData.forecast.map((day: any) => (
                        <ForecastCard key={day.date} forecast={day} />
                      ))}
                    </motion.div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </>
  );
}
