import { useCallback, useMemo } from 'react';
import { scaleQuantile } from 'd3-scale';
import { useStyle } from './StyleProvider';

export const useArcCalculations = () => {
  const { colors } = useStyle();

  // Calcular arcos entre condados
  const calculateArcs = useCallback((countyData, selectedCounty) => {
    if (!countyData || !countyData.length || !selectedCounty) {
      return [];
    }
    
    const { flows } = selectedCounty.properties || {};
    if (!flows) return [];

    const arcs = Object.keys(flows).map(toId => {
      const targetCounty = countyData[Number(toId)];
      if (!targetCounty) return null;
      
      return {
        source: selectedCounty,
        target: targetCounty,
        value: flows[toId],
        quantile: 0
      };
    }).filter(Boolean);

    if (arcs.length === 0) return arcs;

    // Crear escala cuantil
    const scale = scaleQuantile()
      .domain(arcs.map(a => Math.abs(a.value)))
      .range(colors.inFlow.map((c, i) => i));

    arcs.forEach(a => {
      a.quantile = scale(Math.abs(a.value));
    });

    return arcs;
  }, [colors]);

  // Calcular flujo total
  const calculateTotalFlow = useCallback((arcs) => {
    if (!arcs || arcs.length === 0) return { inFlow: 0, outFlow: 0 };
    
    return arcs.reduce((acc, arc) => {
      if (arc.value > 0) {
        acc.inFlow += arc.value;
      } else {
        acc.outFlow += Math.abs(arc.value);
      }
      return acc;
    }, { inFlow: 0, outFlow: 0 });
  }, []);

  // Calcular estadísticas de flujo
  const calculateFlowStatistics = useCallback((arcs) => {
    if (!arcs || arcs.length === 0) return null;
    
    const values = arcs.map(a => Math.abs(a.value));
    const sortedValues = [...values].sort((a, b) => a - b);
    
    return {
      count: arcs.length,
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      median: sortedValues[Math.floor(sortedValues.length / 2)]
    };
  }, []);

  return {
    calculateArcs,
    calculateTotalFlow,
    calculateFlowStatistics
  };
};