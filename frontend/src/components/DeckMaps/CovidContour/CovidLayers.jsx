import React, { useMemo } from 'react';
import { ContourLayer } from '@deck.gl/aggregation-layers';
import { useCovidData } from './CovidDataProvider';
import { useCovidView } from './CovidViewProvider';
import { useCovidConfig } from './CovidConfigProvider';

export const CovidLayers = () => {
  const { covidData } = useCovidData();          // Solo necesita datos
  const { selectedWeek } = useCovidView();       // Solo necesita semana
  const { cellSize, contours } = useCovidConfig(); // Solo necesita configuración

  const layers = useMemo(() => {
    if (!covidData.length) return [];

    return [
      new ContourLayer({
        id: 'covid-contour-layer',
        data: covidData,
        getPosition: d => {
          if (d.longitude !== undefined && d.latitude !== undefined) {
            return [d.longitude, d.latitude];
          } else if (d.geometry?.coordinates) {
            const [longitude, latitude] = d.geometry.coordinates;
            return [longitude, latitude];
          }
          return [0, 0];
        },
        getWeight: d => {
          const cases = (d.casesByWeek && d.casesByWeek[selectedWeek]) || 0;
          const population = d.population || d.POP || 1;
          const result = (cases / population) * 100000;
          return isFinite(result) ? result : 0;
        },
        updateTriggers: { getWeight: selectedWeek },
        pickable: true,
        aggregation: 'MAX',
        contours,
        cellSize,
        opacity: 0.8
      })
    ];
  }, [covidData, selectedWeek, contours, cellSize]);

  return layers;
};