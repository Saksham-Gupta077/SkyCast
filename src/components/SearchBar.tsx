import React, { useState } from 'react';
import { Search, MapPin, Loader2, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationRequest: () => void;
  isLoading: boolean;
  recentSearches?: string[];
  onRecentSelect?: (city: string) => void;
}

export function SearchBar({ onSearch, onLocationRequest, isLoading, recentSearches = [], onRecentSelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-2">
      <motion.form 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onSubmit={handleSubmit} 
        className="relative flex gap-3"
      >
        <motion.div 
          animate={{ scale: isFocused ? 1.02 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative flex-1"
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            {isLoading ? (
              <Loader2 className="h-5 w-5 text-white/70 animate-spin" />
            ) : (
              <Search className="h-5 w-5 text-white/70" />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for a city..."
            className="block w-full pl-12 pr-4 py-3 border border-white/20 rounded-2xl leading-5 bg-white/10 backdrop-blur-xl text-white placeholder-white/60 focus:outline-none focus:bg-white/20 focus:ring-2 focus:ring-white/50 transition-colors shadow-lg sm:text-base font-medium"
            disabled={isLoading}
          />
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onLocationRequest}
          disabled={isLoading}
          className="p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-colors disabled:opacity-50 shadow-lg flex items-center justify-center"
          title="Use current location"
        >
          <MapPin className="h-5 w-5" />
        </motion.button>
      </motion.form>

      {recentSearches.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 px-1"
        >
          <Clock className="w-3 h-3 text-white/60" />
          {recentSearches.map((city, idx) => (
            <button
              key={`${city}-${idx}`}
              onClick={() => onRecentSelect?.(city)}
              disabled={isLoading}
              className="text-xs font-medium px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-white/80 transition-colors"
            >
              {city}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
