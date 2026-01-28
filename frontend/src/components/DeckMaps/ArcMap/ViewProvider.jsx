import React, { createContext, useState, useContext, useCallback } from 'react';

const ViewContext = createContext();

const INITIAL_VIEW_STATE = {
  longitude: -100,
  latitude: 40.7,
  zoom: 3,
  maxZoom: 15,
  pitch: 30,
  bearing: 30
};

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json';

export const ViewProvider = ({ 
  children,
  initialViewState = INITIAL_VIEW_STATE,
  initialMapStyle = MAP_STYLE,
  initialStrokeWidth = 1
}) => {
  const [viewState, setViewState] = useState(initialViewState);
  const [mapStyle, setMapStyle] = useState(initialMapStyle);
  const [strokeWidth, setStrokeWidth] = useState(initialStrokeWidth);
  const [interactive, setInteractive] = useState(true);

  // Resetear vista
  const resetView = useCallback(() => {
    setViewState(INITIAL_VIEW_STATE);
  }, []);

  // Actualizar vista con animación
  const flyTo = useCallback((coordinates, zoom = 10) => {
    setViewState(prev => ({
      ...prev,
      longitude: coordinates[0],
      latitude: coordinates[1],
      zoom,
      transitionDuration: 1000,
      transitionInterpolator: { type: 'linear' }
    }));
  }, []);

  // Zoom in/out
  const zoomIn = useCallback(() => {
    setViewState(prev => ({
      ...prev,
      zoom: Math.min(prev.zoom + 1, 15)
    }));
  }, []);

  const zoomOut = useCallback(() => {
    setViewState(prev => ({
      ...prev,
      zoom: Math.max(prev.zoom - 1, 3)
    }));
  }, []);

  const value = {
    // Estado
    viewState,
    mapStyle,
    strokeWidth,
    interactive,
    
    // Setters
    setViewState,
    setMapStyle,
    setStrokeWidth,
    setInteractive,
    
    // Métodos
    resetView,
    flyTo,
    zoomIn,
    zoomOut
  };

  return (
    <ViewContext.Provider value={value}>
      {children}
    </ViewContext.Provider>
  );
};

export const useView = () => {
  const context = useContext(ViewContext);
  if (!context) {
    throw new Error('useView must be used within a ViewProvider');
  }
  return context;
};