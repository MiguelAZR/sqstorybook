import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

const StyleContext = createContext();

const DEFAULT_IN_FLOW_COLORS = [
  [255, 255, 204],
  [199, 233, 180],
  [127, 205, 187],
  [65, 182, 196],
  [29, 145, 192],
  [34, 94, 168],
  [12, 44, 132]
];

const DEFAULT_OUT_FLOW_COLORS = [
  [255, 255, 178],
  [254, 217, 118],
  [254, 178, 76],
  [253, 141, 60],
  [252, 78, 42],
  [227, 26, 28],
  [177, 0, 38]
];

export const StyleProvider = ({ 
  children,
  inFlowColors = DEFAULT_IN_FLOW_COLORS,
  outFlowColors = DEFAULT_OUT_FLOW_COLORS,
  theme = 'light'
}) => {
  const [colors, setColors] = useState({
    inFlow: inFlowColors,
    outFlow: outFlowColors
  });
  
  const [currentTheme, setCurrentTheme] = useState(theme);
  const [arcOpacity, setArcOpacity] = useState(0.8);
  const [arcElevation, setArcElevation] = useState(0);

  // Cambiar tema
  const toggleTheme = useCallback(() => {
    setCurrentTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  // Actualizar paleta de colores
  const updateColorPalette = useCallback((type, newColors) => {
    setColors(prev => ({
      ...prev,
      [type === 'inflow' ? 'inFlow' : 'outFlow']: newColors
    }));
  }, []);

  // Generar colores para gradientes
  const gradientColors = useMemo(() => {
    return {
      inFlow: colors.inFlow.map(color => `rgb(${color.join(',')})`),
      outFlow: colors.outFlow.map(color => `rgb(${color.join(',')})`)
    };
  }, [colors]);

  const value = {
    // Estado
    colors,
    theme: currentTheme,
    arcOpacity,
    arcElevation,
    gradientColors,
    
    // Setters
    setColors,
    setTheme: setCurrentTheme,
    setArcOpacity,
    setArcElevation,
    
    // Métodos
    toggleTheme,
    updateColorPalette
  };

  return (
    <StyleContext.Provider value={value}>
      {children}
    </StyleContext.Provider>
  );
};

export const useStyle = () => {
  const context = useContext(StyleContext);
  if (!context) {
    throw new Error('useStyle must be used within a StyleProvider');
  }
  return context;
};