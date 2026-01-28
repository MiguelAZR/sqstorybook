import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

const MS_PER_WEEK = 1000 * 60 * 60 * 24 * 7;
const INITIAL_VIEW_STATE = {
  longitude: -100,
  latitude: 40,
  zoom: 3,
  maxZoom: 10
};

const CovidViewContext = createContext();

export const useCovidView = () => {
  const context = useContext(CovidViewContext);
  if (!context) throw new Error('useCovidView debe usarse dentro de CovidViewProvider');
  return context;
};

// ¡RECIBE covidData como prop!
export const CovidViewProvider = ({ 
  children,
  initialWeek = 35,
  covidData = []  // ← Datos pasados como prop
}) => {
  const [selectedWeek, setSelectedWeek] = useState(initialWeek);
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  
  // Ya no usa useCovidData() aquí
  // En su lugar, usa covidData que viene como prop

  const availableWeeks = useMemo(() => {
    if (!covidData.length) return [];
    
    const weeksSet = new Set();
    covidData.forEach(item => {
      if (item.casesByWeek) {
        Object.keys(item.casesByWeek).forEach(week => {
          weeksSet.add(parseInt(week));
        });
      }
    });
    
    return Array.from(weeksSet).sort((a, b) => a - b);
  }, [covidData]); // ← Depende de covidData prop

  const getWeekStats = useCallback(() => {
    if (!covidData.length) return null;
    
    let totalCases = 0;
    let maxCases = 0;
    let affectedCounties = 0;
    
    covidData.forEach(item => {
      const cases = (item.casesByWeek && item.casesByWeek[selectedWeek]) || 0;
      if (cases > 0) {
        totalCases += cases;
        affectedCounties++;
        if (cases > maxCases) maxCases = cases;
      }
    });
    
    return {
      totalCases,
      maxCases,
      affectedCounties,
      totalCounties: covidData.length,
      week: selectedWeek
    };
  }, [covidData, selectedWeek]); // ← Depende de covidData prop

  const getTooltipInfo = useCallback((info) => {
    if (!info.object || !info.object.contour) return null;
    
    const date = new Date(Date.UTC(2020, 0, 20) + selectedWeek * MS_PER_WEEK);
    const threshold = info.object.contour.threshold;
    
    let caseStr;
    if (Array.isArray(threshold)) {
      if (threshold[1] === 1) {
        caseStr = '<1 new case';
      } else if (threshold[0] === 2000) {
        caseStr = '>2,000 new cases';
      } else {
        caseStr = `${threshold[0]}-${threshold[1]} new cases`;
      }
    } else {
      caseStr = `${threshold} new cases`;
    }

    return {
      date: date.toISOString().slice(0, 10),
      cases: caseStr,
      text: `Week of ${date.toISOString().slice(0, 10)}\n${caseStr} per 100K residents`
    };
  }, [selectedWeek]);

  const value = {
    selectedWeek,
    availableWeeks,
    viewState,
    weekStats: getWeekStats(),
    changeWeek: setSelectedWeek,
    updateViewState: setViewState,
    resetView: () => setViewState(INITIAL_VIEW_STATE),
    getTooltipInfo
  };

  return (
    <CovidViewContext.Provider value={value}>
      {children}
    </CovidViewContext.Provider>
  );
};