import React from 'react';
import { useAccidentsMap } from './AccidentsMapProvider';

export const AccidentsMapTooltip = () => {
  const { hoverInfo, fatalities, incidents, selectedYear } = useAccidentsMap();

  if (!hoverInfo?.object) {
    return null;
  }

  const { object, x, y } = hoverInfo;
  const props = object.properties;
  const key = `${props.state}-${props.type}-${props.id}`;
  const f = fatalities[selectedYear]?.[key] || 0;
  const r = incidents[selectedYear]?.[key] || 0;

  const content = r > 0 ? (
    <div>
      <b>{f}</b> people died in <b>{r}</b> crashes on{' '}
      {props.type === 'SR' ? props.state : props.type}-{props.id} in <b>{selectedYear}</b>
    </div>
  ) : (
    <div>
      no accidents recorded in <b>{selectedYear}</b>
    </div>
  );

  return (
    <div 
      className="accidents-tooltip"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        zIndex: 1000,
        background: 'white',
        padding: '12px 16px',
        borderRadius: '6px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        pointerEvents: 'none',
        maxWidth: '320px',
        fontSize: '14px',
        lineHeight: '1.4',
        fontFamily: 'Arial, sans-serif',
        borderLeft: '4px solid #e74c3c'
      }}
    >
      <div style={{ 
        fontWeight: 'bold', 
        fontSize: '16px', 
        marginBottom: '6px',
        color: '#2c3e50'
      }}>
        {props.name} ({props.state})
      </div>
      <div style={{ color: '#34495e' }}>
        {content}
      </div>
      <div style={{ 
        marginTop: '8px', 
        fontSize: '12px', 
        color: '#7f8c8d',
        borderTop: '1px solid #eee',
        paddingTop: '6px'
      }}>
        Length: {props.length?.toFixed(2) || 'N/A'} miles
      </div>
    </div>
  );
};