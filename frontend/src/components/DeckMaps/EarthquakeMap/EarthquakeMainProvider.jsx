import React from 'react';
import { EarthquakeDataProvider, useEarthquakeData } from './EarthquakeDataProvider';
import { EarthquakeTimeProvider } from './EarthquakeTimeProvider';
import { Earthquake3DViewProvider } from './Earthquake3DViewProvider';
import { EarthquakeConfigProvider } from './EarthquakeConfigProvider';

// Wrapper que conecta DataProvider con TimeProvider
const EarthquakeTimeProviderWrapper = ({ children, animationSpeed }) => {
  const { earthquakes } = useEarthquakeData();
  
  return (
    <EarthquakeTimeProvider 
      earthquakes={earthquakes}
      initialAnimationSpeed={animationSpeed}
    >
      {children}
    </EarthquakeTimeProvider>
  );
};

export const EarthquakeMainProvider = (props) => {
  return (
    <EarthquakeDataProvider
      dataUrl={props.dataUrl}
      externalData={props.data}
    >
      <EarthquakeTimeProviderWrapper animationSpeed={props.animationSpeed}>
        <Earthquake3DViewProvider
          initialViewState={props.initialViewState}
        >
          <EarthquakeConfigProvider
            mapStyle={props.mapStyle}
            initialRadiusScale={props.radiusScale}
            initialOpacity={props.opacity}
          >
            {props.children}
          </EarthquakeConfigProvider>
        </Earthquake3DViewProvider>
      </EarthquakeTimeProviderWrapper>
    </EarthquakeDataProvider>
  );
};