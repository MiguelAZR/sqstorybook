import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

export const COLOR_RANGE = [
  [1, 152, 189],    // Azul oscuro
  [73, 227, 206],   // Turquesa
  [216, 254, 181],  // Verde claro
  [254, 237, 177],  // Amarillo
  [254, 173, 84],   // Naranja
  [209, 55, 78]     // Rojo
];

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json';

const HeatmapConfigContext = createContext();

export const useHeatmapConfig = () => {
  const context = useContext(HeatmapConfigContext);
  if (!context) throw new Error('useHeatmapConfig debe usarse dentro de HeatmapConfigProvider');
  return context;
};

export const HeatMapConfigProvider = ({ 
  children,
  initialRadius = 1000,
  initialUpperPercentile = 100,
  initialCoverage = 1,
  mapStyle = MAP_STYLE
}) => {
  const [radius, setRadius] = useState(initialRadius);
  const [upperPercentile, setUpperPercentile] = useState(initialUpperPercentile);
  const [coverage, setCoverage] = useState(initialCoverage);
  const [elevationScale, setElevationScale] = useState(50);
  const [colorRangeIndex, setColorRangeIndex] = useState(0);
  
  // Rangos de colores predefinidos
  const colorRanges = useMemo(() => [
    {
      name: "Blue to Red",
      colors: COLOR_RANGE
    },
    {
      name: "Heat",
      colors: [
        [255, 255, 204],
        [255, 237, 160],
        [254, 217, 118],
        [254, 178, 76],
        [253, 141, 60],
        [252, 78, 42],
        [227, 26, 28],
        [189, 0, 38],
        [128, 0, 38]
      ]
    },
    {
      name: "Viridis",
      colors: [
        [68, 1, 84],
        [72, 35, 116],
        [64, 67, 135],
        [52, 94, 141],
        [41, 120, 142],
        [32, 144, 140],
        [34, 167, 132],
        [68, 190, 112],
        [122, 209, 81],
        [189, 222, 38]
      ]
    },
    {
      name: "Plasma",
      colors: [
        [13, 8, 135],
        [84, 2, 163],
        [139, 10, 165],
        [185, 50, 137],
        [219, 92, 104],
        [244, 136, 73],
        [254, 188, 43],
        [240, 249, 33]
      ]
    }
  ], []);

  const currentColorRange = useMemo(() => 
    colorRanges[colorRangeIndex].colors,
    [colorRanges, colorRangeIndex]
  );

  // Material 3D configuración
  const material3D = useMemo(() => ({
    ambient: 0.64,
    diffuse: 0.6,
    shininess: 32,
    specularColor: [51, 51, 51],
    getMaterial: (intensity = 1) => ({
      ambient: 0.64 * intensity,
      diffuse: 0.6 * intensity,
      shininess: 32,
      specularColor: [51, 51, 51]
    })
  }), []);

  const value = {
    // Configuración del heatmap
    radius,
    upperPercentile,
    coverage,
    elevationScale,
    
    // Colores
    currentColorRange,
    colorRanges,
    colorRangeIndex,
    
    // Estilos
    mapStyle,
    material3D,
    
    // Setters
    setRadius,
    setUpperPercentile,
    setCoverage,
    setElevationScale,
    setColorRangeIndex,
    
    // Funciones de utilidad
    nextColorScheme: () => {
      setColorRangeIndex((prev) => (prev + 1) % colorRanges.length);
    },
    
    // Valores predefinidos
    presets: {
      detailed: { radius: 500, upperPercentile: 90, coverage: 0.8 },
      overview: { radius: 2000, upperPercentile: 100, coverage: 1 },
      highlight: { radius: 800, upperPercentile: 95, coverage: 0.9 }
    }
  };

  return (
    <HeatmapConfigContext.Provider value={value}>
      {children}
    </HeatmapConfigContext.Provider>
  );
};