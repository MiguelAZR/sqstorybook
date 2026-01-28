import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';
import { AmbientLight, PointLight, LightingEffect } from '@deck.gl/core';

const HeatmapView3DContext = createContext();

export const useHeatmapView3D = () => {
  const context = useContext(HeatmapView3DContext);
  if (!context) throw new Error('useHeatmapView3D debe usarse dentro de HeatmapView3DProvider');
  return context;
};

export const HeatMapView3DProvider = ({ 
  children,
  initialViewState = {
    longitude: -1.415727,
    latitude: 52.232395,
    zoom: 6.6,
    minZoom: 5,
    maxZoom: 15,
    pitch: 40.5,
    bearing: -27
  },
  // Recibe datos del heatmap como prop
  heatmapData = []
}) => {
  const [viewState, setViewState] = useState(initialViewState);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1.0);
  
  // Configuración de iluminación 3D
  const lightingEffect = useMemo(() => {
    const ambientLight = new AmbientLight({
      color: [255, 255, 255],
      intensity: 1.0
    });

    const pointLight1 = new PointLight({
      color: [255, 255, 255],
      intensity: 0.8,
      position: [-0.144528, 49.739968, 80000]
    });

    const pointLight2 = new PointLight({
      color: [255, 255, 255],
      intensity: 0.8,
      position: [-3.807751, 54.104682, 8000]
    });

    return new LightingEffect({ ambientLight, pointLight1, pointLight2 });
  }, []);

  // FUNCIÓN AUXILIAR DENTRO DEL PROVIDER (NO FUERA)
  const calculateBounds = (points) => {
    if (!points || points.length === 0) return null;
    
    let minLng = Infinity, maxLng = -Infinity;
    let minLat = Infinity, maxLat = -Infinity;
    
    points.forEach(([lng, lat]) => {
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    });
    
    return {
      minLng, maxLng,
      minLat, maxLat,
      center: [(minLng + maxLng) / 2, (minLat + maxLat) / 2],
      width: maxLng - minLng,
      height: maxLat - minLat
    };
  };

  // Calcular vista óptima basada en datos - CON VERIFICACIÓN
  const optimalViewState = useMemo(() => {
    if (!heatmapData || heatmapData.length === 0) return initialViewState;
    
    const bounds = calculateBounds(heatmapData);
    
    // ¡VERIFICAR SI BOUNDS ES NULL!
    if (!bounds || !bounds.center) return initialViewState;
    
    const center = bounds.center;
    
    return {
      longitude: center[0],
      latitude: center[1],
      zoom: 10,
      pitch: 50,
      bearing: 0
    };
  }, [heatmapData, initialViewState]);

  // Funciones para animaciones 3D
  const startRotationAnimation = useCallback(() => {
    setIsAnimating(true);
  }, []);

  const stopAnimation = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const rotateView = useCallback((angle) => {
    setViewState(prev => ({
      ...prev,
      bearing: (prev.bearing + angle) % 360
    }));
  }, []);

  const changePitch = useCallback((newPitch) => {
    setViewState(prev => ({
      ...prev,
      pitch: Math.max(0, Math.min(85, newPitch))
    }));
  }, []);

  const flyToOptimalView = useCallback(() => {
    setViewState(optimalViewState);
  }, [optimalViewState]);

  // Efecto de animación automática
  React.useEffect(() => {
    if (!isAnimating) return;
    
    const interval = setInterval(() => {
      setViewState(prev => ({
        ...prev,
        bearing: (prev.bearing + 0.5 * animationSpeed) % 360
      }));
    }, 16); // ~60fps
    
    return () => clearInterval(interval);
  }, [isAnimating, animationSpeed]);

  const value = {
    viewState,
    setViewState,
    lightingEffect,
    
    // Animaciones 3D
    isAnimating,
    animationSpeed,
    startRotationAnimation,
    stopAnimation,
    rotateView,
    changePitch,
    flyToOptimalView,
    setAnimationSpeed,
    
    // Vistas predefinidas
    goToTopView: () => setViewState({ ...optimalViewState, pitch: 0 }),
    goTo3DView: () => setViewState({ ...optimalViewState, pitch: 50 }),
    goToSideView: () => setViewState({ ...optimalViewState, pitch: 85 }),
    
    // Información de vista
    viewInfo: {
      pitch: viewState.pitch,
      bearing: viewState.bearing,
      zoom: viewState.zoom,
      // Agregar verificación para optimalViewState
      hasOptimalView: !!(heatmapData && heatmapData.length > 0)
    }
  };

  return (
    <HeatmapView3DContext.Provider value={value}>
      {children}
    </HeatmapView3DContext.Provider>
  );
};