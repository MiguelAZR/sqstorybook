import React, { createContext, useContext } from 'react';

export const COVID_BANDS = [
  { threshold: [0.1, 1], color: [255, 255, 178] },
  { threshold: [1, 10], color: [254, 204, 92] },
  { threshold: [10, 100], color: [253, 141, 60] },
  { threshold: [100, 500], color: [240, 59, 32] },
  { threshold: [500, 2000], color: [189, 0, 38] },
  { threshold: [2000, 10000], color: [159, 0, 80] }
];

const CovidConfigContext = createContext();

export const useCovidConfig = () => {
  const context = useContext(CovidConfigContext);
  if (!context) throw new Error('useCovidConfig debe usarse dentro de CovidConfigProvider');
  return context;
};

export const CovidConfigProvider = ({ 
  children,
  mapStyle = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  cellSize = 60000,
  contours = COVID_BANDS
}) => {
  const value = {
    mapStyle,
    cellSize,
    contours,
    MS_PER_WEEK: 1000 * 60 * 60 * 24 * 7,
    COVID_BANDS
  };

  return (
    <CovidConfigContext.Provider value={value}>
      {children}
    </CovidConfigContext.Provider>
  );
};