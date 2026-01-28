import React from 'react';
import { DeckGL } from '@deck.gl/react';
import { Map } from 'react-map-gl/maplibre';
import { AccidentsMapProvider, useAccidentsMap } from './AccidentsMapProvider';
import { AccidentsMapLayers } from './AccidentsMapLayers';
import { AccidentsMapTooltip } from './AccidentsMapTooltip';
import { AccidentsMapControls } from './AccidentsMapControls';
import { LoadingComp } from '../LoadingComp';

// Componente interno que usa el contexto
const AccidentsMapInternal = () => {
  const { loading, viewState, mapStyle } = useAccidentsMap();
  const layers = AccidentsMapLayers();

  if (loading) {
    return <LoadingComp />;
  }

  return (
    <div style={{ 
      height: '600px', 
      width: '100%', 
      position: 'relative',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    }}>
      <AccidentsMapControls />
      
      <DeckGL
        layers={layers}
        pickingRadius={5}
        initialViewState={viewState}
        controller={{
          doubleClickZoom: true,
          touchZoom: true,
          touchRotate: true,
          keyboard: true,
          scrollZoom: true,
          dragPan: true,
          dragRotate: false
        }}
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0 
        }}
        getTooltip={({ object }) => {
          if (!object) return null;
          const props = object.properties;
          return {
            html: `<strong>${props.name}</strong><br/>${props.state} - ${props.type}${props.id}`,
            style: {
              backgroundColor: 'white',
              color: '#333',
              fontSize: '12px',
              padding: '6px 10px',
              borderRadius: '4px'
            }
          };
        }}
      >
        <Map 
          reuseMaps 
          mapStyle={mapStyle}
          style={{ width: '100%', height: '100%' }}
          attributionControl={true}
          preserveDrawingBuffer={true}
        />
        <AccidentsMapTooltip />
      </DeckGL>
      
      {/* Footer con información */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        zIndex: 100,
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '8px 12px',
        borderRadius: '6px',
        fontSize: '11px',
        color: '#666',
        fontFamily: 'Arial, sans-serif',
        maxWidth: '250px'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
          Legend
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2px' }}>
          <div style={{ 
            width: '12px', 
            height: '2px', 
            backgroundColor: 'rgb(26, 152, 80)',
            marginRight: '6px'
          }} />
          <span>Low accident rate</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ 
            width: '12px', 
            height: '6px', 
            backgroundColor: 'rgb(168, 0, 0)',
            marginRight: '6px'
          }} />
          <span>High accident rate</span>
        </div>
      </div>
    </div>
  );
};

// Componente exportado ya envuelto en su Provider
export const AccidentsMapComp = (props) => {
  return (
    <AccidentsMapProvider
      initialYear={props.year}
      externalAccidents={props.accidents}
      roadsUrl={props.roads}
      mapStyle={props.mapStyle}
    >
      <AccidentsMapInternal />
    </AccidentsMapProvider>
  );
};
