import React, { useMemo } from 'react';
import { ScatterplotLayer } from '@deck.gl/layers';
import { useEarthquakeTime } from './EarthquakeTimeProvider';
import { useEarthquake3DView } from './Earthquake3DViewProvider';
import { useEarthquakeConfig } from './EarthquakeConfigProvider';
import { useEarthquakeData } from './EarthquakeDataProvider';

export const EarthquakeLayerComp = () => {
  const { filteredEarthquakes, timeRange } = useEarthquakeTime();
  const { 
    get3DPosition, 
    getColorByDepth, 
    getSizeByMagnitude,
    depthScale 
  } = useEarthquake3DView();
  const { 
    radiusScale, 
    opacity, 
    currentColorScheme,
    showGrid 
  } = useEarthquakeConfig();
  const { stats } = useEarthquakeData();

  const layers = useMemo(() => {
    if (!filteredEarthquakes.length) return [];

    const mainLayer = new ScatterplotLayer({
      id: 'earthquakes-3d',
      data: filteredEarthquakes,
      opacity,
      radiusScale,
      radiusMinPixels: 1,
      radiusMaxPixels: 50,
      wrapLongitude: true,
      getPosition: d => get3DPosition(d.latitude, d.longitude, d.depth),
      getRadius: d => getSizeByMagnitude(d.magnitude),
      getFillColor: d => currentColorScheme.getColor(d.depth, d.magnitude, d.timestamp, timeRange),
      getLineColor: [0, 0, 0, 50],
      getLineWidth: 1,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 0, 255],
      transitions: {
        getRadius: 500,
        getFillColor: 500
      },
      parameters: {
        depthTest: true,
        depthMask: true
      }
    });

    // Capa de grid de profundidad (opcional)
    const gridLayer = showGrid ? new ScatterplotLayer({
      id: 'depth-grid',
      data: generateDepthGrid(filteredEarthquakes, depthScale),
      radiusScale: 10,
      getPosition: d => d.position,
      getRadius: 1,
      getFillColor: [200, 200, 200, 30],
      pickable: false
    }) : null;

    return gridLayer ? [mainLayer, gridLayer] : [mainLayer];
  }, [
    filteredEarthquakes, 
    opacity, 
    radiusScale, 
    get3DPosition, 
    getSizeByMagnitude,
    currentColorScheme, 
    timeRange,
    showGrid,
    depthScale
  ]);

  return layers;
};

// Función auxiliar para generar grid de profundidad
const generateDepthGrid = (earthquakes, depthScale) => {
  if (!earthquakes.length) return [];
  
  // Encontrar límites geográficos
  const bounds = earthquakes.reduce((acc, eq) => {
    acc.minLng = Math.min(acc.minLng, eq.longitude);
    acc.maxLng = Math.max(acc.maxLng, eq.longitude);
    acc.minLat = Math.min(acc.minLat, eq.latitude);
    acc.maxLat = Math.max(acc.maxLat, eq.latitude);
    return acc;
  }, { minLng: Infinity, maxLng: -Infinity, minLat: Infinity, maxLat: -Infinity });
  
  const gridPoints = [];
  const gridSize = 10;
  const lngStep = (bounds.maxLng - bounds.minLng) / gridSize;
  const latStep = (bounds.maxLat - bounds.minLat) / gridSize;
  
  // Crear grid en diferentes profundidades
  const depths = [0, 10, 20, 30, 50, 100]; // km
  
  depths.forEach(depth => {
    for (let i = 0; i <= gridSize; i++) {
      for (let j = 0; j <= gridSize; j++) {
        const lng = bounds.minLng + (lngStep * i);
        const lat = bounds.minLat + (latStep * j);
        
        gridPoints.push({
          position: [lng, lat, -depth * depthScale]
        });
      }
    }
  });
  
  return gridPoints;
};