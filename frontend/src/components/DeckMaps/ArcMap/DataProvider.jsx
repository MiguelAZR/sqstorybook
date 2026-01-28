import React, { createContext, useState, useContext, useCallback } from 'react';

const DataContext = createContext();

const DATA_URL = 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/arc/counties.json';

export const DataProvider = ({ 
  children, 
  initialData = null,
  customDataUrl = DATA_URL 
}) => {
  const [countyData, setCountyData] = useState(initialData || []);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [dataUrl, setDataUrl] = useState(customDataUrl);

  // Cargar datos desde URL
  const fetchData = useCallback(async (url = dataUrl) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(url);
      const { features } = await response.json();
      
      setCountyData(features);
      return features;
    } catch (err) {
      console.error('Error loading data:', err);
      setError(err.message || 'Failed to load data');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dataUrl]);

  // Actualizar datos
  const updateData = useCallback((data) => {
    setCountyData(data);
    setError(null);
  }, []);

  // Seleccionar condado
  const selectCounty = useCallback((county) => {
    setSelectedCounty(county);
  }, []);

  // Limpiar selección
  const clearSelection = useCallback(() => {
    setSelectedCounty(null);
  }, []);

  const value = {
    // Estado
    countyData,
    selectedCounty,
    loading,
    error,
    dataUrl,
    
    // Setters
    setCountyData,
    setSelectedCounty,
    setLoading,
    setError,
    setDataUrl,
    
    // Métodos
    fetchData,
    updateData,
    selectCounty,
    clearSelection
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};