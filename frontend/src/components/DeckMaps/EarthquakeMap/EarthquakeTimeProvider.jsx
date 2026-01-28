import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';

const MS_PER_DAY = 8.64e7;

const EarthquakeTimeContext = createContext();

export const useEarthquakeTime = () => {
  const context = useContext(EarthquakeTimeContext);
  if (!context) throw new Error('useEarthquakeTime debe usarse dentro de EarthquakeTimeProvider');
  return context;
};

export const EarthquakeTimeProvider = ({ 
  children,
  // Recibe datos de terremotos como prop
  earthquakes = [],
  initialAnimationSpeed = MS_PER_DAY * 30
}) => {
  const [timeFilter, setTimeFilter] = useState([0, 0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(initialAnimationSpeed);
  const [currentTime, setCurrentTime] = useState(0);

  // Calcular rango de tiempo desde los datos
  const timeRange = useMemo(() => {
    if (!earthquakes || earthquakes.length === 0) return [0, 0];
    
    return earthquakes.reduce(
      (range, eq) => {
        range[0] = Math.min(range[0], eq.timestamp);
        range[1] = Math.max(range[1], eq.timestamp);
        return range;
      },
      [Infinity, -Infinity]
    );
  }, [earthquakes]);

  // Filtrar terremotos por tiempo actual
  const filteredEarthquakes = useMemo(() => {
    if (!earthquakes.length) return [];
    
    const [startTime, endTime] = timeFilter;
    return earthquakes.filter(eq => 
      eq.timestamp >= startTime && eq.timestamp <= endTime
    );
  }, [earthquakes, timeFilter]);

  // Inicializar filtro cuando tenemos datos
  useEffect(() => {
    if (timeRange[0] !== Infinity && timeRange[1] !== -Infinity) {
      setTimeFilter([timeRange[0], timeRange[1]]);
      setCurrentTime(timeRange[1]);
    }
  }, [timeRange]);

  // Animación automática
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const newTime = prev + animationSpeed / 100;
        if (newTime > timeRange[1]) {
          return timeRange[0];
        }
        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, animationSpeed, timeRange]);

  // Actualizar filtro cuando cambia currentTime
  useEffect(() => {
    if (currentTime > 0) {
      setTimeFilter([timeRange[0], currentTime]);
    }
  }, [currentTime, timeRange]);

  const formatTimeLabel = useCallback((timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return `${date.getUTCFullYear()}/${(date.getUTCMonth() + 1).toString().padStart(2, '0')}`;
  }, []);

  const formatFullDate = useCallback((timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toUTCString();
  }, []);

  const playAnimation = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pauseAnimation = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const resetTime = useCallback(() => {
    setCurrentTime(timeRange[1]);
    setTimeFilter([timeRange[0], timeRange[1]]);
    setIsPlaying(false);
  }, [timeRange]);

  const jumpToTime = useCallback((timestamp) => {
    setCurrentTime(timestamp);
    setIsPlaying(false);
  }, []);

  const setFilterRange = useCallback((startTime, endTime) => {
    setTimeFilter([startTime, endTime]);
    setCurrentTime(endTime);
  }, []);

  const value = {
    // Estado
    timeFilter,
    currentTime,
    isPlaying,
    animationSpeed,
    timeRange,
    
    // Datos filtrados
    filteredEarthquakes,
    
    // Funciones
    playAnimation,
    pauseAnimation,
    resetTime,
    jumpToTime,
    setFilterRange,
    setAnimationSpeed,
    formatTimeLabel,
    formatFullDate,
    
    // Utilidades
    getTimeProgress: () => {
      if (timeRange[0] === timeRange[1]) return 0;
      return ((currentTime - timeRange[0]) / (timeRange[1] - timeRange[0])) * 100;
    },
    
    getFilteredStats: () => {
      if (filteredEarthquakes.length === 0) return null;
      
      const magnitudes = filteredEarthquakes.map(eq => eq.magnitude);
      const depths = filteredEarthquakes.map(eq => eq.depth);
      
      return {
        count: filteredEarthquakes.length,
        percentage: (filteredEarthquakes.length / earthquakes.length * 100).toFixed(1),
        maxMagnitude: Math.max(...magnitudes),
        avgMagnitude: magnitudes.reduce((a, b) => a + b, 0) / magnitudes.length,
        maxDepth: Math.max(...depths)
      };
    }
  };

  return (
    <EarthquakeTimeContext.Provider value={value}>
      {children}
    </EarthquakeTimeContext.Provider>
  );
};