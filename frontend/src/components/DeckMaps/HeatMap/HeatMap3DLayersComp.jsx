import React, { useMemo, useEffect, useRef } from 'react';
import { HexagonLayer } from '@deck.gl/aggregation-layers';
import { useHeatmapData } from './HeatMapDataProvider';
import { useHeatmapConfig } from './HeatMapConfigProvider';

export const HeatMap3DLayersComp = () => {
  const { heatmapData } = useHeatmapData();
  const { 
    radius, 
    upperPercentile, 
    coverage, 
    elevationScale,
    currentColorRange,
    material3D 
  } = useHeatmapConfig();

  const animationRef = useRef(0);

  const layers = useMemo(() => {
    if (!heatmapData.length) return [];

    return [
      new HexagonLayer({
        id: 'heatmap-3d',
        gpuAggregation: true,
        colorRange: currentColorRange,
        coverage,
        data: heatmapData,
        elevationRange: [0, 3000],
        elevationScale,
        extruded: true,
        getPosition: d => d,
        pickable: true,
        radius,
        upperPercentile,
        material: material3D,
        transitions: {
          elevationScale: {
            duration: 2000,
            easing: (t) => 1 - Math.pow(1 - t, 3) // Easing cúbico
          },
          getColorValue: {
            duration: 1000,
            easing: (t) => t * t * (3 - 2 * t) // Easing suave
          }
        },
        // Optimizaciones para 3D
        fp64: false,
        wireframe: false,
        opacity: 0.9,
        lightSettings: {
          lightsPosition: [-0.144528, 49.739968, 80000, -3.807751, 54.104682, 8000],
          ambientRatio: 0.4,
          diffuseRatio: 0.6,
          specularRatio: 0.2,
          lightsStrength: [0.8, 0.0, 0.8, 0.0],
          numberOfLights: 2
        }
      })
    ];
  }, [
    heatmapData, 
    radius, 
    upperPercentile, 
    coverage, 
    elevationScale,
    currentColorRange,
    material3D
  ]);

  // Animación de "respiración" para elevationScale
  useEffect(() => {
    let animationId;
    
    const animate = () => {
      const time = Date.now() / 1000;
      const newScale = 50 + Math.sin(time) * 20; // Oscila entre 30 y 70
      // Aquí actualizarías elevationScale si quisieras animación automática
      animationId = requestAnimationFrame(animate);
    };

    // Descomenta para animación automática:
    // animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return layers;
};