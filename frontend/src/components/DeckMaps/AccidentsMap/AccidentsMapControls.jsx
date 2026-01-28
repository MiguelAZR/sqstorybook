import React from 'react';
import { useAccidentsMap } from './AccidentsMapProvider';

export const AccidentsMapControls = () => {
  const { availableYears, selectedYear, changeYear, resetView } = useAccidentsMap();

  if (availableYears.length === 0) {
    return null;
  }

  return (
    <div className="map-controls" style={{
      position: 'absolute',
      top: '20px',
      left: '20px',
      zIndex: 100,
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '15px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif',
      minWidth: '220px',
      backdropFilter: 'blur(5px)'
    }}>
      <div style={{ marginBottom: '15px' }}>
        <div style={{ 
          fontSize: '16px', 
          fontWeight: 'bold', 
          color: '#2c3e50',
          marginBottom: '8px'
        }}>
          Highway Accident Data
        </div>
        <div style={{ 
          fontSize: '12px', 
          color: '#7f8c8d',
          marginBottom: '12px'
        }}>
          Select a year to filter accident data
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="year-select" style={{ 
          display: 'block', 
          marginBottom: '6px',
          fontWeight: '600',
          color: '#34495e'
        }}>
          Year
        </label>
        <select 
          id="year-select"
          value={selectedYear} 
          onChange={(e) => changeYear(Number(e.target.value))}
          style={{ 
            width: '100%',
            padding: '8px 12px',
            border: '2px solid #ddd',
            borderRadius: '6px',
            fontSize: '14px',
            backgroundColor: 'white',
            cursor: 'pointer',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#3498db'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        >
          {availableYears.map(year => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '10px',
        marginTop: '10px'
      }}>
        <button
          onClick={resetView}
          style={{
            flex: 1,
            padding: '8px 12px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}
        >
          Reset View
        </button>
      </div>

      <div style={{ 
        marginTop: '15px', 
        paddingTop: '15px',
        borderTop: '1px solid #eee',
        fontSize: '11px',
        color: '#95a5a6',
        textAlign: 'center'
      }}>
        Data source: U.S. Department of Transportation
      </div>
    </div>
  );
};