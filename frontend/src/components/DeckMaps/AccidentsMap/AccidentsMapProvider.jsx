import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';
import { scaleLinear, scaleThreshold } from 'd3-scale';

const DATA_URL = {
  ACCIDENTS: 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/highway/accidents.csv',
  ROADS: 'https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/highway/roads.json'
};

export const COLOR_SCALE = scaleThreshold()
  .domain([0, 4, 8, 12, 20, 32, 52, 84, 136, 220])
  .range([
    [26, 152, 80],
    [102, 189, 99],
    [166, 217, 106],
    [217, 239, 139],
    [255, 255, 191],
    [254, 224, 139],
    [253, 174, 97],
    [244, 109, 67],
    [215, 48, 39],
    [168, 0, 0]
  ]);

const WIDTH_SCALE = scaleLinear().clamp(true).domain([0, 200]).range([10, 2000]);

const INITIAL_VIEW_STATE = {
  latitude: 38,
  longitude: -100,
  zoom: 4,
  minZoom: 2,
  maxZoom: 8
};

// 1. Crear el Contexto
const AccidentsMapContext = createContext();

// 2. Hook personalizado para usar el contexto
export const useAccidentsMap = () => {
  const context = useContext(AccidentsMapContext);
  if (!context) {
    throw new Error('useAccidentsMap debe usarse dentro de AccidentsMapProvider');
  }
  return context;
};

// 3. Provider Component
export const AccidentsMapProvider = ({ 
  children, 
  initialYear = 2015,
  externalAccidents = null,
  roadsUrl = DATA_URL.ROADS,
  mapStyle = 'https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json'
}) => {
  // --- ESTADO CENTRALIZADO ---
  const [hoverInfo, setHoverInfo] = useState(null);
  const [accidents, setAccidents] = useState(externalAccidents || []);
  const [roadsData, setRoadsData] = useState([]);
  const [loading, setLoading] = useState(!externalAccidents);
  const [availableYears, setAvailableYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(initialYear);
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

  // --- FUNCIONES DE CARGA DE DATOS ---
  const fetchRoadsData = useCallback(async () => {
    try {
      if (typeof roadsUrl === 'string') {
        const resp = await fetch(roadsUrl);
        const { features } = await resp.json();
        setRoadsData(features);
      } else {
        setRoadsData(roadsUrl);
      }
    } catch (error) {
      console.error('Error loading roads data:', error);
    }
  }, [roadsUrl]);

  const fetchAccidentsData = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await fetch(DATA_URL.ACCIDENTS);
      const text = await resp.text();
      const lines = text.split('\n').slice(1);
      
      const accidentData = lines
        .filter(line => line.trim())
        .map(line => {
          const [state, type, id, year, incidents, fatalities] = line.split(',');
          return {
            state,
            type,
            id,
            year: parseInt(year),
            incidents: parseInt(incidents),
            fatalities: parseInt(fatalities)
          };
        })
        .filter(acc => !isNaN(acc.year) && !isNaN(acc.incidents) && !isNaN(acc.fatalities));
      
      setAccidents(accidentData);
      
      const years = [...new Set(accidentData.map(acc => acc.year))].sort((a, b) => a - b);
      setAvailableYears(years);
      if (years.length > 0 && !selectedYear) {
        setSelectedYear(years[0]);
      }
    } catch (error) {
      console.error('Error loading accidents data:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedYear]);

  // --- EFECTOS PARA CARGA DE DATOS ---
  useEffect(() => {
    fetchRoadsData();
  }, [fetchRoadsData]);

  useEffect(() => {
    if (!externalAccidents) {
      fetchAccidentsData();
    } else {
      const years = [...new Set(externalAccidents.map(acc => acc.year))].sort((a, b) => a - b);
      setAvailableYears(years);
      setLoading(false);
    }
  }, [externalAccidents, fetchAccidentsData]);

  // --- CÁLCULOS MEMOIZADOS ---
  const aggregateAccidents = useMemo(() => {
    const incidents = {};
    const fatalities = {};

    const dataToUse = externalAccidents || accidents;
    
    if (dataToUse && dataToUse.length > 0) {
      for (const a of dataToUse) {
        const key = `${a.state}-${a.type}-${a.id}`;
        if (!incidents[a.year]) incidents[a.year] = {};
        if (!fatalities[a.year]) fatalities[a.year] = {};
        incidents[a.year][key] = a.incidents;
        fatalities[a.year][key] = a.fatalities;
      }
    }
    return { incidents, fatalities };
  }, [externalAccidents, accidents]);

  const { incidents, fatalities } = aggregateAccidents;

  // --- FUNCIONES DE MANIPULACIÓN ---
  const changeYear = useCallback((year) => {
    setSelectedYear(year);
  }, []);

  const updateViewState = useCallback((newViewState) => {
    setViewState(newViewState);
  }, []);

  const resetView = useCallback(() => {
    setViewState(INITIAL_VIEW_STATE);
  }, []);

  // --- FUNCIÓN PARA OBTENER ESTADÍSTICAS ---
  const getRoadStats = useCallback((roadId) => {
    if (!roadId || !incidents[selectedYear] || !fatalities[selectedYear]) {
      return null;
    }
    
    return {
      incidents: incidents[selectedYear][roadId] || 0,
      fatalities: fatalities[selectedYear][roadId] || 0,
      year: selectedYear
    };
  }, [incidents, fatalities, selectedYear]);

  // --- VALOR DEL CONTEXTO ---
  const value = {
    // Estado
    hoverInfo,
    roadsData,
    loading,
    availableYears,
    selectedYear,
    viewState,
    incidents,
    fatalities,
    
    // Funciones
    setHoverInfo,
    changeYear,
    updateViewState,
    resetView,
    getRoadStats,
    
    // Constantes y escalas
    COLOR_SCALE,
    WIDTH_SCALE,
    INITIAL_VIEW_STATE,
    mapStyle
  };

  return (
    <AccidentsMapContext.Provider value={value}>
      {children}
    </AccidentsMapContext.Provider>
  );
};