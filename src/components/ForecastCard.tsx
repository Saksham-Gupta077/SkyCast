import { format, parseISO } from 'date-fns';
import { motion } from 'motion/react';
import { DailyForecast } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface ForecastCardProps {
  forecast: DailyForecast;
}

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export function ForecastCard({ forecast }: ForecastCardProps) {
  const date = parseISO(forecast.date);
  const dayName = format(date, 'EEE');
  const monthDay = format(date, 'MMM d');

  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center justify-center p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg hover:bg-white/20 transition-colors cursor-pointer"
    >
      <span className="text-xs font-semibold text-white/90 tracking-wide">{dayName}</span>
      <span className="text-[10px] text-white/60 mb-2 font-medium">{monthDay}</span>
      
      <div className="my-2 text-white drop-shadow-md">
        <WeatherIcon condition={forecast.condition} isDay={true} className="w-8 h-8" />
      </div>
      
      <div className="flex items-center gap-2 text-xs mt-1">
        <span className="font-bold text-white text-sm">{forecast.max_temp}°</span>
        <span className="text-white/60 font-medium">{forecast.min_temp}°</span>
      </div>
    </motion.div>
  );
}
