import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const DATA_URL = 'https://raw.githubusercontent.com/uber-web/kepler.gl-data/master/earthquakes/data.csv';

const EarthquakeDataContext = createContext();

export const useEarthquakeData = () => {
  const context = useContext(EarthquakeDataContext);
  if (!context) throw new Error('useEarthquakeData debe usarse dentro de EarthquakeDataProvider');
  return context;
};

export const EarthquakeDataProvider = ({ 
  children, 
  dataUrl = DATA_URL,
  externalData = null
}) => {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(!externalData);
  const [error, setError] = useState(null);

  const parseEarthquakeData = useCallback((csvText) => {
    const lines = csvText.split('\n').slice(1);
    
    return lines
      .filter(line => line.trim())
      .map(line => {
        const parts = line.split(',');
        if (parts.length < 5) return null;
        
        const [DateTime, Latitude, Longitude, Depth, Magnitude] = parts;
        
        const timestamp = new Date(`${DateTime} UTC`).getTime();
        const latitude = parseFloat(Latitude);
        const longitude = parseFloat(Longitude);
        const depth = parseFloat(Depth);
        const magnitude = parseFloat(Magnitude);
        
        if (isNaN(timestamp) || isNaN(latitude) || isNaN(longitude) || 
            isNaN(depth) || isNaN(magnitude)) {
          return null;
        }
        
        return {
          timestamp,
          latitude,
          longitude,
          depth,
          magnitude,
          id: `${timestamp}-${latitude}-${longitude}`
        };
      })
      .filter(eq => eq !== null);
  }, []);

  const fetchEarthquakeData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(dataUrl);
      const text = await response.text();
      
      const parsedData = parseEarthquakeData(text);
      setEarthquakes(parsedData);
      
    } catch (err) {
      console.error('Error loading earthquake data:', err);
      setError(`Failed to load earthquake data: ${err.message}`);
      setEarthquakes([]);
    } finally {
      setLoading(false);
    }
  }, [dataUrl, parseEarthquakeData]);

  useEffect(() => {
    if (externalData) {
      setEarthquakes(externalData);
      setLoading(false);
    } else {
      fetchEarthquakeData();
    }
  }, [externalData, fetchEarthquakeData]);

  // Calcular estadísticas
  const earthquakeStats = React.useMemo(() => {
    if (earthquakes.length === 0) return null;
    
    const magnitudes = earthquakes.map(eq => eq.magnitude);
    const depths = earthquakes.map(eq => eq.depth);
    
    return {
      total: earthquakes.length,
      maxMagnitude: Math.max(...magnitudes),
      minMagnitude: Math.min(...magnitudes),
      avgMagnitude: magnitudes.reduce((a, b) => a + b, 0) / magnitudes.length,
      maxDepth: Math.max(...depths),
      minDepth: Math.min(...depths),
      avgDepth: depths.reduce((a, b) => a + b, 0) / depths.length,
      timeRange: earthquakes.reduce(
        (range, eq) => {
          range[0] = Math.min(range[0], eq.timestamp);
          range[1] = Math.max(range[1], eq.timestamp);
          return range;
        },
        [Infinity, -Infinity]
      )
    };
  }, [earthquakes]);

  const value = {
    earthquakes,
    loading,
    error,
    stats: earthquakeStats,
    refreshData: fetchEarthquakeData,
    
    // Funciones de utilidad
    filterByTimeRange: (startTime, endTime) => {
      return earthquakes.filter(eq => 
        eq.timestamp >= startTime && eq.timestamp <= endTime
      );
    },
    
    filterByMagnitude: (minMagnitude, maxMagnitude) => {
      return earthquakes.filter(eq => 
        eq.magnitude >= minMagnitude && eq.magnitude <= maxMagnitude
      );
    }
  };

  return (
    <EarthquakeDataContext.Provider value={value}>
      {children}
    </EarthquakeDataContext.Provider>
  );
};