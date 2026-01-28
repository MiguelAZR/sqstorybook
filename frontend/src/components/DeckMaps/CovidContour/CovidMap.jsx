import React from 'react';
import { DeckGL } from '@deck.gl/react';
import { Map } from 'react-map-gl/maplibre';
import { CovidMainProvider } from './CovidMainProvider';
import { CovidLayers } from './CovidLayers';
import { CovidControls } from './CovidControls';
import { LoadingComp } from '../LoadingComp';
import { useCovidData } from './CovidDataProvider';
import { useCovidView } from './CovidViewProvider';
import { useCovidConfig } from './CovidConfigProvider';

// Componente interno que usa los hooks específicos
const CovidMapInternal = ({ width = '100%', height = '600px' }) => {
  const { loading, error, covidData } = useCovidData();
  const { viewState, getTooltipInfo } = useCovidView();
  const { mapStyle } = useCovidConfig();
  const layers = CovidLayers();

  if (loading) return <LoadingComp />;
  if (error) return <div>Error: {error}</div>;
  if (!covidData.length) return <div>No data</div>;

  return (
    <div style={{ width, height, position: 'relative' }}>
      <CovidControls />
      
      <DeckGL
        initialViewState={viewState}
        controller={true}
        layers={layers}
        getTooltip={(info) => {
          const tooltipData = getTooltipInfo(info);
          return tooltipData ? {
            html: `<div>${tooltipData.text}</div>`,
            style: { backgroundColor: 'white' }
          } : null;
        }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Map 
          reuseMaps 
          mapStyle={mapStyle}
          style={{ width: '100%', height: '100%' }}
        />
      </DeckGL>
    </div>
  );
};

// Componente exportado - Solo recibe props y envuelve en Providers
export const CovidMap = (props) => {
  return (
    <CovidMainProvider
      initialWeek={props.week}
      dataUrl={props.data}
      externalData={props.externalData}
      mapStyle={props.mapStyle}
      cellSize={props.cellSize}
      contours={props.contours}
    >
      <CovidMapInternal 
        width={props.width}
        height={props.height}
      />
    </CovidMainProvider>
  );
};
