import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog, 
  CloudDrizzle,
  Moon
} from 'lucide-react';
import { motion } from 'motion/react';
import { WeatherCondition } from '../types';

interface WeatherIconProps {
  condition: WeatherCondition;
  isDay?: boolean;
  className?: string;
}

export function WeatherIcon({ condition, isDay = true, className = "w-6 h-6" }: WeatherIconProps) {
  const renderIcon = () => {
    switch (condition.type) {
      case 'clear':
        return isDay ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Sun className={className} />
          </motion.div>
        ) : (
          <motion.div
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Moon className={className} />
          </motion.div>
        );
      case 'clouds':
        return (
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Cloud className={className} />
          </motion.div>
        );
      case 'fog':
        return (
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7], x: [-2, 2, -2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <CloudFog className={className} />
          </motion.div>
        );
      case 'drizzle':
        return (
          <motion.div
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <CloudDrizzle className={className} />
          </motion.div>
        );
      case 'rain':
        return (
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <CloudRain className={className} />
          </motion.div>
        );
      case 'snow':
        return (
          <motion.div
            animate={{ y: [-3, 3, -3], rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <CloudSnow className={className} />
          </motion.div>
        );
      case 'thunderstorm':
        return (
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <CloudLightning className={className} />
          </motion.div>
        );
      default:
        return isDay ? <Sun className={className} /> : <Moon className={className} />;
    }
  };

  return renderIcon();
}
