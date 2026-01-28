import React from 'react';
import { useCovidView } from './CovidViewProvider'; // Solo necesita vista

export const CovidControls = () => {
  const { 
    selectedWeek, 
    availableWeeks, 
    changeWeek,
    resetView,
    weekStats 
  } = useCovidView();

  if (availableWeeks.length === 0) return null;

  return (
    <div style={{ /* estilos */ }}>
      <select 
        value={selectedWeek}
        onChange={(e) => changeWeek(parseInt(e.target.value))}
      >
        {availableWeeks.map(week => (
          <option key={week} value={week}>
            Week {week}
          </option>
        ))}
      </select>
      
      <button onClick={resetView}>Reset View</button>
      
      {weekStats && (
        <div>
          <div>Total Cases: {weekStats.totalCases.toLocaleString()}</div>
          <div>Affected Counties: {weekStats.affectedCounties}</div>
        </div>
      )}
    </div>
  );
};