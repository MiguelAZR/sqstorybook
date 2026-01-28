import React, { useEffect } from 'react';
import { Map } from 'react-map-gl/maplibre';
import { DeckGL } from '@deck.gl/react';
import { useArcData } from './useArcData';
import { useArcLayers } from './useArcLayers';
import { useView } from './ViewProvider';
import { LoadingComp } from '../LoadingComp';
import {ArcMapProvider} from "./Provider";

export const ArcMap = ({
  // Props del componente
  height = '500px',
  width = '100%',
  className = '',
  autoLoad = true,
  showControls = true,
  showTooltip = true,
  onCountySelect,
  onViewStateChange,
  // Props específicas
  initialViewState,
  mapStyle: propMapStyle,
  ...restProps
}) => {
  // Hooks de datos
  const { 
    countyData, 
    selectedCounty, 
    loading, 
    error, 
    fetchData,
    selectCounty,
    clearSelection 
  } = useArcData();

  // Hooks de vista
  const { viewState, mapStyle, setViewState } = useView();

  // Hooks de capas
  const { layers } = useArcLayers(countyData, selectedCounty);

  // Cargar datos automáticamente
  useEffect(() => {
    if (autoLoad && (!countyData || countyData.length === 0) && !loading && !error) {
      fetchData();
    }
  }, [autoLoad, countyData, loading, error, fetchData]);

  // Manejar cambio de vista
  const handleViewStateChange = (viewInfo) => {
    setViewState(viewInfo.viewState);
    if (onViewStateChange) {
      onViewStateChange(viewInfo.viewState);
    }
  };

  // Manejar selección de condado
  const handleCountySelect = (county) => {
    selectCounty(county);
    if (onCountySelect) {
      onCountySelect(county);
    }
  };

  // Tooltip
  const getTooltip = ({ object }) => {
    if (!object || !object.properties) return null;
    
    return {
      html: `
        <div style="padding: 8px; font-family: Arial, sans-serif;">
          <strong>${object.properties.name}</strong>
          ${selectedCounty ? `<br/>Flow: ${selectedCounty.properties.flows?.[object.id] || 0}` : ''}
        </div>
      `,
      style: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        color: '#333',
        borderRadius: '4px',
        padding: '0'
      }
    };
  };

  // Estados
  // if (loading) {
  //   return <LoadingComp/>;
  // }



  return (
    <div 
      style={{ 
        height, 
        width, 
        position: 'relative',
        overflow: 'hidden'
      }} 
      className={className}
      {...restProps}
    >
      {/* Panel de control */}
      {/* {showControls && (
        <ControlPanel 
          selectedCounty={selectedCounty}
          onClearSelection={clearSelection}
          countyData={countyData}
        />
      )} */}

      {/* Mapa DeckGL */}
      <DeckGL
        layers={layers}
        initialViewState={initialViewState || viewState}
        controller={true}
        onViewStateChange={handleViewStateChange}
        getTooltip={showTooltip ? getTooltip : undefined}
        onClick={({ object }) => object && handleCountySelect(object)}
      >
        <Map 
          reuseMaps 
          mapStyle={propMapStyle || mapStyle}
        />
      </DeckGL>
    </div>
  );
};

// Versión con provider incluido
export const ArcMapComp = (props) => (
  <ArcMapProvider {...props.providerProps}>
    <ArcMap {...props} />
  </ArcMapProvider>
);
