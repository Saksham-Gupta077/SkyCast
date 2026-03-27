import { Droplets, Wind, Gauge } from 'lucide-react';
import { motion } from 'motion/react';
import { WeatherData } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherProps {
  data: WeatherData;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export function CurrentWeather({ data }: CurrentWeatherProps) {
  const { current, location } = data;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-lg mx-auto mt-4 mb-6"
    >
      <div className="flex flex-col items-center text-center">
        <motion.div variants={itemVariants} className="flex flex-col items-center">
          <h2 className="text-3xl font-light text-white tracking-tight mb-1 drop-shadow-sm">
            {location.name}
          </h2>
          {location.country && (
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase">
              {location.country}
            </p>
          )}
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-center mt-6 mb-6"
        >
          <WeatherIcon 
            condition={current.condition} 
            isDay={current.is_day} 
            className="w-24 h-24 text-white drop-shadow-2xl" 
          />
          <div className="ml-6 flex flex-col items-start">
            <span className="text-6xl font-bold text-white tracking-tighter drop-shadow-lg">
              {current.temp}°
            </span>
            <span className="text-xl text-white/90 font-medium capitalize mt-1 drop-shadow-md">
              {current.condition.text}
            </span>
            <span className="text-xs text-white/70 font-medium mt-1">
              Feels like {current.feels_like}°
            </span>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-3 gap-3 w-full mt-4"
        >
          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg"
          >
            <Droplets className="w-5 h-5 text-blue-300 mb-2 drop-shadow" />
            <span className="text-[10px] font-medium text-white/70 uppercase tracking-wider mb-1">Humidity</span>
            <span className="text-lg font-bold text-white">{current.humidity}%</span>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg"
          >
            <Wind className="w-5 h-5 text-teal-300 mb-2 drop-shadow" />
            <span className="text-[10px] font-medium text-white/70 uppercase tracking-wider mb-1">Wind</span>
            <span className="text-lg font-bold text-white">{current.wind_speed} <span className="text-xs font-medium text-white/70">km/h</span></span>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex flex-col items-center p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg"
          >
            <Gauge className="w-5 h-5 text-purple-300 mb-2 drop-shadow" />
            <span className="text-[10px] font-medium text-white/70 uppercase tracking-wider mb-1">Pressure</span>
            <span className="text-lg font-bold text-white">{current.pressure} <span className="text-xs font-medium text-white/70">hPa</span></span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
