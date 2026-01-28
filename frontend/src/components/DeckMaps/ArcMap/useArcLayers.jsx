import { useMemo } from 'react';
import { GeoJsonLayer, ArcLayer } from '@deck.gl/layers';
import { useView } from './ViewProvider';
import { useStyle } from './StyleProvider';
import { useArcCalculations } from './useArcCalculations';

export const useArcLayers = (countyData, selectedCounty) => {
  const { strokeWidth, interactive } = useView();
  const { colors, arcOpacity, arcElevation } = useStyle();
  const { calculateArcs } = useArcCalculations();

  // Calcular arcos
  const arcs = useMemo(() => 
    calculateArcs(countyData, selectedCounty), 
    [countyData, selectedCounty, calculateArcs]
  );

  // Capa de condados
  const countyLayer = useMemo(() => {
    if (!countyData || countyData.length === 0) return null;
    
    return new GeoJsonLayer({
      id: 'counties',
      data: countyData,
      stroked: true,
      filled: true,
      getFillColor: [200, 200, 200, 50],
      getLineColor: [0, 0, 0, 100],
      getLineWidth: 1,
      pickable: interactive,
      autoHighlight: interactive,
      highlightColor: [255, 255, 0, 100]
    });
  }, [countyData, interactive]);

  // Capa de arcos
  const arcLayer = useMemo(() => {
    if (!arcs || arcs.length === 0) return null;
    
    return new ArcLayer({
      id: 'arcs',
      data: arcs,
      getSourcePosition: d => d.source.properties.centroid,
      getTargetPosition: d => d.target.properties.centroid,
      getSourceColor: d => 
        d.value > 0 ? colors.inFlow[d.quantile] : colors.outFlow[d.quantile],
      getTargetColor: d => 
        d.value > 0 ? colors.outFlow[d.quantile] : colors.inFlow[d.quantile],
      getWidth: strokeWidth,
      opacity: arcOpacity,
      pickable: false
    });
  }, [arcs, colors, strokeWidth, arcOpacity]);

  // Todas las capas
  const layers = useMemo(() => {
    const layersArray = [];
    
    if (countyLayer) layersArray.push(countyLayer);
    if (arcLayer) layersArray.push(arcLayer);
    
    return layersArray;
  }, [countyLayer, arcLayer]);

  return {
    layers,
    arcs,
    countyLayer,
    arcLayer
  };
};