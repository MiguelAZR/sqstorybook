import React from 'react';
import { HeatMapDataProvider, useHeatmapData } from './HeatMapDataProvider';
import {HeatMapView3DProvider } from './HeatMapView3DProvider';
import { HeatMapConfigProvider } from './HeatMapConfigProvider';

// Wrapper que conecta DataProvider con View3DProvider
const HeatmapView3DProviderWrapper = ({ children, initialViewState }) => {
  const { heatmapData } = useHeatmapData();
  
  return (
    <HeatMapView3DProvider 
      initialViewState={initialViewState}
      heatmapData={heatmapData}
    >
      {children}
    </HeatMapView3DProvider>
  );
};

export const HeatMapMainProvider = (props) => {
  return (
    <HeatMapDataProvider
      dataUrl={props.dataUrl}
      externalData={props.data}
      autoLoad={props.autoLoad}
    >
      <HeatmapView3DProviderWrapper initialViewState={props.initialViewState}>
        <HeatMapConfigProvider
          initialRadius={props.radius}
          initialUpperPercentile={props.upperPercentile}
          initialCoverage={props.coverage}
          mapStyle={props.mapStyle}
        >
          {props.children}
        </HeatMapConfigProvider>
      </HeatmapView3DProviderWrapper>
    </HeatMapDataProvider>
  );
};