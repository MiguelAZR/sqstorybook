import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';
import { MapView } from '@deck.gl/core';

const Earthquake3DViewContext = createContext();

export const useEarthquake3DView = () => {
  const context = useContext(Earthquake3DViewContext);
  if (!context) throw new Error('useEarthquake3DView debe usarse dentro de Earthquake3DViewProvider');
  return context;
};

export const Earthquake3DViewProvider = ({ 
  children,
  initialViewState = {
    latitude: 36.5,
    longitude: -120,
    zoom: 5.5,
    pitch: 45, // Vista inclinada para ver profundidad
    bearing: 0,
    minZoom: 3,
    maxZoom: 15
  }
}) => {
  const [viewState, setViewState] = useState(initialViewState);
  const [depthScale, setDepthScale] = useState(1000); // Factor de exageración de profundidad
  const [showDepthGuide, setShowDepthGuide] = useState(true);
  
  // Vista especial para terremotos bajo tierra
  const mapView = useMemo(() => new MapView({
    repeat: true,
    farZMultiplier: 100 // Para ver bajo tierra
  }), []);

  // Funciones para controlar la vista 3D
  const rotateView = useCallback((angle) => {
    setViewState(prev => ({
      ...prev,
      bearing: (prev.bearing + angle) % 360
    }));
  }, []);

  const changePitch = useCallback((pitch) => {
    setViewState(prev => ({
      ...prev,
      pitch: Math.max(0, Math.min(85, pitch))
    }));
  }, []);

  const changeDepthScale = useCallback((scale) => {
    setDepthScale(Math.max(100, Math.min(5000, scale)));
  }, []);

  const resetView = useCallback(() => {
    setViewState(initialViewState);
    setDepthScale(1000);
  }, [initialViewState]);

  // Vistas predefinidas
  const goToTopView = useCallback(() => {
    setViewState(prev => ({ ...prev, pitch: 0 }));
  }, []);

  const goTo3DView = useCallback(() => {
    setViewState(prev => ({ ...prev, pitch: 45 }));
  }, []);

  const goToCrossSection = useCallback(() => {
    setViewState(prev => ({ ...prev, pitch: 85, bearing: 90 }));
  }, []);

  // Función para calcular posición 3D con profundidad
  const get3DPosition = useCallback((latitude, longitude, depth) => {
    return [longitude, latitude, -depth * depthScale];
  }, [depthScale]);

  // Calcular color basado en profundidad
  const getColorByDepth = useCallback((depth) => {
    // De rojo (superficial) a azul (profundo)
    const normalizedDepth = Math.min(depth / 100, 1); // Suponiendo max 100km
    
    const r = Math.floor(255 * (1 - normalizedDepth));
    const g = Math.floor(100 * normalizedDepth);
    const b = Math.floor(255 * normalizedDepth);
    
    return [r, g, b];
  }, []);

  // Calcular tamaño basado en magnitud
  const getSizeByMagnitude = useCallback((magnitude) => {
    // Escala logarítmica
    return Math.pow(1.8, magnitude) * 50;
  }, []);

  const value = {
    // Estado
    viewState,
    mapView,
    depthScale,
    showDepthGuide,
    
    // Setters
    setViewState,
    setDepthScale,
    setShowDepthGuide,
    
    // Funciones de control
    rotateView,
    changePitch,
    changeDepthScale,
    resetView,
    get3DPosition,
    getColorByDepth,
    getSizeByMagnitude,
    
    // Vistas predefinidas
    goToTopView,
    goTo3DView,
    goToCrossSection,
    
    // Información de vista
    viewInfo: {
      pitch: viewState.pitch,
      bearing: viewState.bearing,
      zoom: viewState.zoom,
      depthExaggeration: depthScale / 1000
    }
  };

  return (
    <Earthquake3DViewContext.Provider value={value}>
      {children}
    </Earthquake3DViewContext.Provider>
  );
};