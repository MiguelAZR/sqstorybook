import React, { useMemo } from 'react';
import { GeoJsonLayer } from '@deck.gl/layers';
import { useAccidentsMap } from './AccidentsMapProvider';

export const AccidentsMapLayers = () => {
  const { 
    roadsData, 
    fatalities, 
    incidents, 
    selectedYear, 
    setHoverInfo,
    COLOR_SCALE,
    WIDTH_SCALE 
  } = useAccidentsMap();

  const layers = useMemo(() => [
    new GeoJsonLayer({
      id: 'highways',
      data: roadsData,
      lineWidthMinPixels: 0.5,
      getLineColor: (f) => {
        if (!fatalities[selectedYear]) {
          return [200, 200, 200];
        }
        const key = `${f.properties.state}-${f.properties.type}-${f.properties.id}`;
        const fatalitiesPer1KMile = ((fatalities[selectedYear][key] || 0) / f.properties.length) * 1000;
        return COLOR_SCALE(fatalitiesPer1KMile);
      },
      getLineWidth: (f) => {
        if (!incidents[selectedYear]) {
          return 10;
        }
        const key = `${f.properties.state}-${f.properties.type}-${f.properties.id}`;
        const incidentsPer1KMile = ((incidents[selectedYear][key] || 0) / f.properties.length) * 1000;
        return WIDTH_SCALE(incidentsPer1KMile);
      },
      pickable: true,
      onHover: setHoverInfo,
      updateTriggers: {
        getLineColor: { selectedYear },
        getLineWidth: { selectedYear }
      },
      transitions: {
        getLineColor: 1000,
        getLineWidth: 1000
      },
      // Propiedades adicionales para mejor rendimiento
      filled: false,
      stroked: true,
      wireframe: false,
      extruded: false
    })
  ], [roadsData, fatalities, incidents, selectedYear, COLOR_SCALE, WIDTH_SCALE, setHoverInfo]);

  return layers;
};