import React from 'react';
import { DataProvider } from './DataProvider';
import { ViewProvider } from './ViewProvider';
import { StyleProvider } from './StyleProvider';

export const ArcMapProvider = ({ 
  children,
  // Props para DataProvider
  initialData,
  customDataUrl,
  // Props para ViewProvider
  initialViewState,
  initialMapStyle,
  initialStrokeWidth,
  // Props para StyleProvider
  inFlowColors,
  outFlowColors,
  theme
}) => {
  return (
    <DataProvider 
      initialData={initialData}
      customDataUrl={customDataUrl}
    >
      <ViewProvider 
        initialViewState={initialViewState}
        initialMapStyle={initialMapStyle}
        initialStrokeWidth={initialStrokeWidth}
      >
        <StyleProvider 
          inFlowColors={inFlowColors}
          outFlowColors={outFlowColors}
          theme={theme}
        >
          {children}
        </StyleProvider>
      </ViewProvider>
    </DataProvider>
  );
};
