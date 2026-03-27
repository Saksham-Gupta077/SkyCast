import { motion } from 'motion/react';
import { WeatherCondition } from '../types';
import { useEffect, useState, useMemo } from 'react';

interface Props {
  condition?: WeatherCondition;
  isDay?: boolean;
}

export function WeatherBackground({ condition, isDay = true }: Props) {
  const type = condition?.type || 'clear';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getGradient = () => {
    if (!isDay) {
      switch (type) {
        case 'rain':
        case 'drizzle':
        case 'thunderstorm': return 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)';
        case 'snow': return 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #0f172a 100%)';
        case 'clouds':
        case 'fog': return 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #0f172a 100%)';
        default: return 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #172554 100%)'; // clear night
      }
    } else {
      switch (type) {
        case 'clear': return 'linear-gradient(135deg, #38bdf8 0%, #3b82f6 50%, #0284c7 100%)';
        case 'clouds': return 'linear-gradient(135deg, #94a3b8 0%, #60a5fa 50%, #cbd5e1 100%)';
        case 'rain':
        case 'drizzle': return 'linear-gradient(135deg, #475569 0%, #64748b 50%, #334155 100%)';
        case 'thunderstorm': return 'linear-gradient(135deg, #334155 0%, #1e293b 50%, #475569 100%)';
        case 'snow': return 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #94a3b8 100%)';
        case 'fog': return 'linear-gradient(135deg, #94a3b8 0%, #cbd5e1 50%, #64748b 100%)';
        default: return 'linear-gradient(135deg, #38bdf8 0%, #3b82f6 50%, #0284c7 100%)';
      }
    }
  };

  const particles = useMemo(() => {
    if (type === 'rain' || type === 'drizzle' || type === 'thunderstorm') {
      return Array.from({ length: 80 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: Math.random() * 0.4 + 0.4,
        delay: Math.random() * 1,
        opacity: Math.random() * 0.4 + 0.2,
      }));
    }
    if (type === 'snow') {
      return Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 3 + 3,
        delay: Math.random() * 3,
        xOffset: Math.random() * 50 - 25,
      }));
    }
    if (type === 'clouds' || type === 'fog') {
      return Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100 - 20}%`,
        top: `${Math.random() * 100 - 20}%`,
        size: Math.random() * 300 + 200,
        duration: Math.random() * 20 + 20,
        xOffset: Math.random() * 100 + 50,
        yOffset: Math.random() * 50 - 25,
      }));
    }
    if (type === 'clear' && !isDay) {
      return Array.from({ length: 100 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
      }));
    }
    if (type === 'clear' && isDay) {
      return Array.from({ length: 4 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100 - 20}%`,
        top: `${Math.random() * 100 - 20}%`,
        size: Math.random() * 400 + 300,
        duration: Math.random() * 10 + 10,
      }));
    }
    return [];
  }, [type, isDay]);

  const renderParticles = () => {
    if (type === 'rain' || type === 'drizzle' || type === 'thunderstorm') {
      return particles.map((p) => (
        <motion.div
          key={`rain-${p.id}`}
          className="absolute w-[2px] h-[25px] bg-white/40 rounded-full"
          style={{ left: p.left, top: '-10%' }}
          animate={{ y: ['0vh', '120vh'] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: p.delay,
          }}
        />
      ));
    }
    if (type === 'snow') {
      return particles.map((p) => (
        <motion.div
          key={`snow-${p.id}`}
          className="absolute bg-white/70 rounded-full"
          style={{ left: p.left, top: '-10%', width: p.size, height: p.size }}
          animate={{
            y: ['0vh', '120vh'],
            x: [0, p.xOffset, 0],
          }}
          transition={{
            y: { duration: p.duration, repeat: Infinity, ease: 'linear', delay: p.delay },
            x: { duration: p.duration * 0.8, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' },
          }}
        />
      ));
    }
    if (type === 'clouds' || type === 'fog') {
      return particles.map((p) => (
        <motion.div
          key={`cloud-${p.id}`}
          className="absolute bg-white/10 rounded-full blur-3xl"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            x: [0, p.xOffset, 0],
            y: [0, p.yOffset, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatType: 'reverse'
          }}
        />
      ));
    }
    if (type === 'clear' && !isDay) {
      return particles.map((p) => (
        <motion.div
          key={`star-${p.id}`}
          className="absolute bg-white rounded-full"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ));
    }
    if (type === 'clear' && isDay) {
      return particles.map((p) => (
        <motion.div
          key={`ray-${p.id}`}
          className="absolute bg-yellow-100/20 rounded-full blur-3xl"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatType: 'reverse'
          }}
        />
      ));
    }
    return null;
  };

  if (!mounted) return <div className="fixed inset-0 w-full h-full -z-10 bg-slate-900" />;

  return (
    <motion.div
      className="fixed inset-0 w-full h-full -z-10 overflow-hidden"
      style={{ backgroundSize: '200% 200%' }}
      animate={{ 
        background: getGradient(),
        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
      }}
      transition={{ 
        background: { duration: 2, ease: "easeInOut" },
        backgroundPosition: { duration: 20, repeat: Infinity, ease: "linear" }
      }}
    >
      {/* Thunderstorm flashes */}
      {type === 'thunderstorm' && (
        <motion.div
          className="absolute inset-0 bg-white mix-blend-overlay"
          animate={{ opacity: [0, 0, 0.8, 0, 0, 0.5, 0] }}
          transition={{ duration: 8, repeat: Infinity, times: [0, 0.9, 0.92, 0.94, 0.96, 0.98, 1] }}
        />
      )}

      {renderParticles()}
    </motion.div>
  );
}
