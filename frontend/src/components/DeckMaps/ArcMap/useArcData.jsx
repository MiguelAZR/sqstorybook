import { useCallback } from 'react';
import { useData } from './DataProvider';

export const useArcData = () => {
  const { 
    countyData, 
    selectedCounty,
    loading,
    error,
    fetchData,
    selectCounty,
    clearSelection 
  } = useData();

  // Verificar si hay datos
  const hasData = useCallback(() => {
    return countyData && countyData.length > 0;
  }, [countyData]);

  // Obtener estadísticas
  const getStatistics = useCallback(() => {
    if (!hasData()) return null;
    
    return {
      totalCounties: countyData.length,
      selectedCountyName: selectedCounty?.properties?.name || 'None',
      hasSelection: !!selectedCounty
    };
  }, [countyData, selectedCounty, hasData]);

  // Buscar condado por nombre
  const findCountyByName = useCallback((name) => {
    return countyData.find(county => 
      county.properties?.name?.toLowerCase().includes(name.toLowerCase())
    );
  }, [countyData]);

  return {
    // Estado
    countyData,
    selectedCounty,
    loading,
    error,
    hasData: hasData(),
    
    // Métodos
    fetchData,
    selectCounty,
    clearSelection,
    getStatistics,
    findCountyByName
  };
};