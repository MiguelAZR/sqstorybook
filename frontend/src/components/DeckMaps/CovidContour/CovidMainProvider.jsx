import React from 'react';
import { CovidDataProvider } from './CovidDataProvider';
import { CovidViewProvider } from './CovidViewProvider';
import { CovidConfigProvider } from './CovidConfigProvider';

// Este es un Provider "wrapper" que combina todos los Providers
export const CovidMainProvider = (props) => {
  return (
    <CovidDataProvider
      dataUrl={props.dataUrl}
      externalData={props.externalData}
    >
      <CovidViewProvider initialWeek={props.initialWeek}>
        <CovidConfigProvider
          mapStyle={props.mapStyle}
          cellSize={props.cellSize}
          contours={props.contours}
        >
          {props.children}
        </CovidConfigProvider>
      </CovidViewProvider>
    </CovidDataProvider>
  );
};