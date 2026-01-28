import React, { createContext, useState, useContext, useMemo } from 'react';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json';

const EarthquakeConfigContext = createContext();

export const useEarthquakeConfig = () => {
  const context = useContext(EarthquakeConfigContext);
  if (!context) throw new Error('useEarthquakeConfig debe usarse dentro de EarthquakeConfigProvider');
  return context;
};

export const EarthquakeConfigProvider = ({ 
  children,
  mapStyle = MAP_STYLE,
  initialRadiusScale = 100,
  initialOpacity = 0.8
}) => {
  const [radiusScale, setRadiusScale] = useState(initialRadiusScale);
  const [opacity, setOpacity] = useState(initialOpacity);
  const [showGrid, setShowGrid] = useState(true);
  const [colorScheme, setColorScheme] = useState('depth'); // 'depth', 'magnitude', 'time'
  
  // Esquemas de color
  const colorSchemes = useMemo(() => ({
    depth: {
      name: 'By Depth',
      description: 'Red (shallow) to Blue (deep)',
      getColor: (depth, magnitude, timestamp) => {
        const normalizedDepth = Math.min(depth / 100, 1);
        const r = Math.floor(255 * (1 - normalizedDepth));
        const g = Math.floor(100 * normalizedDepth);
        const b = Math.floor(255 * normalizedDepth);
        return [r, g, b];
      }
    },
    magnitude: {
      name: 'By Magnitude',
      description: 'Yellow (weak) to Red (strong)',
      getColor: (depth, magnitude, timestamp) => {
        const normalizedMag = Math.min((magnitude - 1) / 9, 1); // 1-10 scale
        const r = Math.floor(255 * normalizedMag);
        const g = Math.floor(255 * (1 - normalizedMag));
        const b = 0;
        return [r, g, b];
      }
    },
    time: {
      name: 'By Time',
      description: 'Blue (old) to Red (recent)',
      getColor: (depth, magnitude, timestamp, timeRange) => {
        if (!timeRange || timeRange[0] === timeRange[1]) return [100, 100, 100];
        
        const normalizedTime = (timestamp - timeRange[0]) / (timeRange[1] - timeRange[0]);
        const r = Math.floor(255 * normalizedTime);
        const g = Math.floor(100 * (1 - normalizedTime));
        const b = Math.floor(255 * (1 - normalizedTime));
        return [r, g, b];
      }
    }
  }), []);

  const currentColorScheme = useMemo(() => 
    colorSchemes[colorScheme] || colorSchemes.depth,
    [colorSchemes, colorScheme]
  );

  const value = {
    // Configuración
    mapStyle,
    radiusScale,
    opacity,
    showGrid,
    colorScheme,
    
    // Esquemas
    colorSchemes,
    currentColorScheme,
    
    // Setters
    setRadiusScale,
    setOpacity,
    setShowGrid,
    setColorScheme,
    
    // Presets
    presets: {
      detailed: { radiusScale: 150, opacity: 0.9 },
      overview: { radiusScale: 70, opacity: 0.6 },
      analysis: { radiusScale: 100, opacity: 0.8 }
    },
    
    // Funciones de utilidad
    applyPreset: (presetName) => {
      const preset = value.presets[presetName];
      if (preset) {
        setRadiusScale(preset.radiusScale);
        setOpacity(preset.opacity);
      }
    }
  };

  return (
    <EarthquakeConfigContext.Provider value={value}>
      {children}
    </EarthquakeConfigContext.Provider>
  );
};