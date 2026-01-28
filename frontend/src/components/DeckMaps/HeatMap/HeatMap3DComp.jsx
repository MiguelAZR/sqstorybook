import React from 'react';
import { DeckGL } from '@deck.gl/react';
import { Map } from 'react-map-gl/maplibre';
import { HeatMapMainProvider } from './HeatMapMainProvider';
import { HeatMap3DLayersComp } from './HeatMap3DLayersComp';
import { HeatMap3DControlsComp } from './HeatMap3DControlsComp';
import { LoadingComp } from '../LoadingComp';
import { HeatMap3DTooltip } from './HeatMap3DTooltip';
import { useHeatmapData } from './HeatMapDataProvider';
import { useHeatmapView3D } from './HeatMapView3DProvider';
import { useHeatmapConfig } from './HeatMapConfigProvider';

// Componente interno
const Heatmap3DMapInternal = ({ width = '100%', height = '600px', className = '' }) => {
  const { loading, error, heatmapData } = useHeatmapData();
  const { viewState, lightingEffect } = useHeatmapView3D();
  const { mapStyle } = useHeatmapConfig();
  const layers = HeatMap3DLayersComp();

  if (loading) return <LoadingComp />;
  if (error) return <ErrorDisplay error={error} />;
  if (!heatmapData.length) return <NoDataDisplay />;

  return (
    <div style={{ 
      width, 
      height, 
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '12px',
      boxShadow: '0 15px 50px rgba(0,0,0,0.3)'
    }} className={className}>
      <HeatMap3DControlsComp />
      
      <DeckGL
        layers={layers}
        effects={[lightingEffect]}
        initialViewState={viewState}
        controller={{
          doubleClickZoom: true,
          touchZoom: true,
          touchRotate: true,
          keyboard: true,
          scrollZoom: true,
          dragPan: true,
          dragRotate: true // ¡Importante para 3D!
        }}
        // getTooltip={HeatMap3DTooltip.getTooltip}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <Map 
          reuseMaps 
          mapStyle={mapStyle}
          style={{ width: '100%', height: '100%' }}
          attributionControl={true}
          preserveDrawingBuffer={true}
        />
      </DeckGL>
      
      <HeatmapLegend />
    </div>
  );
};

// Componentes auxiliares
const ErrorDisplay = ({ error }) => (
  <div style={{ 
    width: '100%', 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #ff6b6b 0%, #c44569 100%)',
    color: 'white',
    padding: '20px',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '48px', marginBottom: '20px' }}>⚠️</div>
    <div style={{ fontWeight: 'bold', fontSize: '20px', marginBottom: '10px' }}>
      Error Loading 3D Heatmap
    </div>
    <div style={{ marginBottom: '20px', maxWidth: '400px' }}>
      {error}
    </div>
  </div>
);

const NoDataDisplay = () => (
  <div style={{ 
    width: '100%', 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    alignItems: 'center', 
    justifyContent: 'center',
    background: '#2d3436',
    color: '#dfe6e9',
    padding: '20px',
    textAlign: 'center'
  }}>
    <div style={{ fontSize: '48px', marginBottom: '20px' }}>📊</div>
    <div style={{ fontWeight: 'bold', fontSize: '20px', marginBottom: '10px' }}>
      No 3D Heatmap Data
    </div>
  </div>
);

const HeatmapLegend = () => (
  <div style={{
    position: 'absolute',
    bottom: '15px',
    left: '15px',
    zIndex: 100,
    background: 'rgba(0, 0, 0, 0.75)',
    color: 'white',
    padding: '10px 15px',
    borderRadius: '8px',
    fontSize: '11px',
    fontFamily: 'Arial, sans-serif',
    backdropFilter: 'blur(5px)',
    maxWidth: '200px'
  }}>
    <div style={{ fontWeight: 'bold', marginBottom: '5px', color: '#ff6b6b' }}>
      3D Heatmap Legend
    </div>
    <div style={{ fontSize: '10px', color: '#aaa', lineHeight: '1.4' }}>
      Height indicates density • Color indicates intensity
    </div>
  </div>
);

// Componente exportado
export const HeatMap3DMapComp = (props) => {
  return (
    <HeatMapMainProvider
      data={props.data}
      dataUrl={props.dataUrl}
      autoLoad={props.autoLoad}
      initialViewState={props.initialViewState}
      radius={props.radius}
      upperPercentile={props.upperPercentile}
      coverage={props.coverage}
      mapStyle={props.mapStyle}
    >
      <Heatmap3DMapInternal 
        width={props.width}
        height={props.height}
        className={props.className}
      />
    </HeatMapMainProvider>
  );
};
