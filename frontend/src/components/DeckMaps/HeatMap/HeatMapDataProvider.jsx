import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { CSVLoader } from '@loaders.gl/csv';
import { load } from '@loaders.gl/core';

const DATA_URL = 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/3d-heatmap/heatmap-data.csv';

const HeatmapDataContext = createContext();

export const useHeatmapData = () => {
  const context = useContext(HeatmapDataContext);
  if (!context) throw new Error('useHeatmapData debe usarse dentro de HeatmapDataProvider');
  return context;
};

export const HeatMapDataProvider = ({ 
  children, 
  dataUrl = DATA_URL,
  externalData = null,
  autoLoad = true
}) => {
  const [heatmapData, setHeatmapData] = useState([]);
  const [loading, setLoading] = useState(autoLoad && !externalData);
  const [error, setError] = useState(null);

  const fetchHeatmapData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await load(dataUrl, CSVLoader, {
        csv: { header: true, dynamicTyping: true }
      });

      const csvData = result.data || result;
      
      if (!Array.isArray(csvData)) {
        throw new Error('Los datos CSV no son un array válido');
      }

      const points = csvData
        .map((d) => {
          const lng = d.lng ?? d.longitude ?? d.lon ?? d.x;
          const lat = d.lat ?? d.latitude ?? d.y;
          
          if (lng === undefined || lat === undefined) {
            return null;
          }
          
          const lngNum = Number(lng);
          const latNum = Number(lat);
          
          return Number.isFinite(lngNum) && Number.isFinite(latNum) 
            ? [lngNum, latNum] 
            : null;
        })
        .filter(point => point !== null);

      setHeatmapData(points);
    } catch (err) {
      console.error('Error loading heatmap data:', err);
      setError(`Failed to load heatmap data: ${err.message}`);
      setHeatmapData([]);
    } finally {
      setLoading(false);
    }
  }, [dataUrl]);

  useEffect(() => {
    if (externalData) {
      setHeatmapData(externalData);
      setLoading(false);
    } else if (autoLoad) {
      fetchHeatmapData();
    } else {
      setLoading(false);
    }
  }, [externalData, autoLoad, fetchHeatmapData]);

  const refreshData = useCallback(() => {
    if (!externalData) {
      fetchHeatmapData();
    }
  }, [externalData, fetchHeatmapData]);

  const value = {
    heatmapData,
    loading,
    error,
    refreshData,
    dataStats: {
      totalPoints: heatmapData.length,
      bounds: heatmapData.length > 0 ? calculateBounds(heatmapData) : null
    }
  };

  return (
    <HeatmapDataContext.Provider value={value}>
      {children}
    </HeatmapDataContext.Provider>
  );
};

// Función auxiliar para calcular límites
const calculateBounds = (points) => {
  if (points.length === 0) return null;
  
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