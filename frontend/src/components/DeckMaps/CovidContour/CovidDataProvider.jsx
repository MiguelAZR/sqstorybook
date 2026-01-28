import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const DEFAULT_DATA_URL = 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/contour/covid-by-county.json';

const CovidDataContext = createContext();

export const useCovidData = () => {
  const context = useContext(CovidDataContext);
  if (!context) throw new Error('useCovidData debe usarse dentro de CovidDataProvider');
  return context;
};

export const CovidDataProvider = ({ 
  children, 
  dataUrl = DEFAULT_DATA_URL,
  externalData = null 
}) => {
  const [covidData, setCovidData] = useState([]);
  const [loading, setLoading] = useState(!externalData);
  const [error, setError] = useState(null);
  
  const fetchCovidData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(dataUrl);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const rawData = await response.json();
      let processedData = [];
      
      if (rawData.features) {
        processedData = rawData.features.map(feature => ({
          ...feature.properties,
          geometry: feature.geometry
        }));
      } else if (Array.isArray(rawData)) {
        processedData = rawData;
      } else {
        processedData = rawData.data || rawData || [];
      }
      
      setCovidData(processedData);
    } catch (err) {
      setError(`Failed to load COVID data: ${err.message}`);
      setCovidData([]);
    } finally {
      setLoading(false);
    }
  }, [dataUrl]);

  useEffect(() => {
    if (!externalData) {
      fetchCovidData();
    } else {
      setCovidData(externalData);
      setLoading(false);
    }
  }, [externalData, fetchCovidData]);

  const value = {
    covidData,
    loading,
    error,
    refreshData: fetchCovidData
  };

  return (
    <CovidDataContext.Provider value={value}>
      {children}
    </CovidDataContext.Provider>
  );
};