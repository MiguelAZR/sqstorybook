import React from 'react';
import { DeckGL } from '@deck.gl/react';
import { Map } from 'react-map-gl/maplibre';
import { EarthquakeMainProvider } from './EarthquakeMainProvider';
import { EarthquakeLayerComp } from './EarthquakeLayerComp';
import { EarthquakeTimelineComp } from './EarthquakeTimelineComp';
// import { EarthquakeInfoPanel } from './components/EarthquakeInfoPanel';
// import { EarthquakeTooltip } from './components/EarthquakeTooltip';
import { LoadingComp } from '../LoadingComp';
import { useEarthquakeData } from './EarthquakeDataProvider';                               
import { useEarthquake3DView } from './Earthquake3DViewProvider';
import { useEarthquakeConfig } from './EarthquakeConfigProvider';

// Componente interno
const EarthquakeMapInternal = ({ 
  width = '100%', 
  height = '600px',
  className = ''
}) => {
  const { loading, error, earthquakes } = useEarthquakeData();
  const { viewState, mapView } = useEarthquake3DView();
  const { mapStyle } = useEarthquakeConfig();
  const layers = EarthquakeLayerComp();

  if (loading) return <LoadingComp />;
  if (error) return <ErrorDisplay error={error} />;
  if (!earthquakes.length) return <NoDataDisplay />;

  return (
    <div style={{ 
      width, 
      height, 
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '12px',
      boxShadow: '0 15px 50px rgba(0,0,0,0.3)'
    }} className={className}>
      {/* <EarthquakeInfoPanel /> */}
      <EarthquakeTimelineComp />
      
      <DeckGL
        views={[mapView]}
        layers={layers}
        initialViewState={viewState}
        controller={{
          doubleClickZoom: true,
          touchZoom: true,
          touchRotate: true,
          keyboard: true,
          scrollZoom: true,
          dragPan: true,
          dragRotate: true
        }}
        // getTooltip={EarthquakeTooltip.getTooltip}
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
      
      <DepthLegend />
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
    <div style={{ fontSize: '48px', marginBottom: '20px' }}>🌋</div>
    <div style={{ fontWeight: 'bold', fontSize: '20px', marginBottom: '10px' }}>
      Error Loading Earthquake Data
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
    <div style={{ fontSize: '48px', marginBottom: '20px' }}>🌍</div>
    <div style={{ fontWeight: 'bold', fontSize: '20px', marginBottom: '10px' }}>
      No Earthquake Data Available
    </div>
  </div>
);

const DepthLegend = () => {
  const { getColorByDepth } = useEarthquake3DView();
  
  return (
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
        Depth Legend
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
        {[0, 10, 20, 30, 50, 100].map(depth => {
          const color = getColorByDepth(depth);
          const colorStyle = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
          
          return (
            <div key={depth} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              fontSize: '10px'
            }}>
              <div style={{ 
                width: '12px', 
                height: '12px', 
                backgroundColor: colorStyle,
                borderRadius: '50%',
                border: '1px solid white'
              }} />
              <span style={{ color: '#ddd' }}>
                {depth === 100 ? '100+ km' : `${depth} km`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Componente exportado
export const EarthquakeMapComp = (props) => {
  return (
    <EarthquakeMainProvider
      data={props.data}
      dataUrl={props.dataUrl}
      animationSpeed={props.animationSpeed}
      initialViewState={props.initialViewState}
      mapStyle={props.mapStyle}
      radiusScale={props.radiusScale}
      opacity={props.opacity}
    >
      <EarthquakeMapInternal 
        width={props.width}
        height={props.height}
        className={props.className}
      />
    </EarthquakeMainProvider>
  );
};

