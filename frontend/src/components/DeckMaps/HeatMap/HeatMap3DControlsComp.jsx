import React, { useState } from 'react';
import { useHeatmapView3D } from './HeatMapView3DProvider';
import { useHeatmapConfig } from './HeatMapConfigProvider';
import { useHeatmapData } from './HeatMapDataProvider';

export const HeatMap3DControlsComp = () => {
  const { 
    viewInfo,
    isAnimating,
    animationSpeed,
    startRotationAnimation,
    stopAnimation,
    rotateView,
    changePitch,
    flyToOptimalView,
    setAnimationSpeed,
    goToTopView,
    goTo3DView,
    goToSideView
  } = useHeatmapView3D();

  const { 
    radius, 
    setRadius,
    upperPercentile,
    setUpperPercentile,
    coverage,
    setCoverage,
    elevationScale,
    setElevationScale,
    currentColorRange,
    colorRanges,
    colorRangeIndex,
    setColorRangeIndex,
    presets
  } = useHeatmapConfig();

  const { dataStats } = useHeatmapData();
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="heatmap-3d-controls" style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      zIndex: 100,
      background: 'rgba(0, 0, 0, 0.85)',
      color: 'white',
      padding: '20px',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)',
      maxWidth: '350px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      maxHeight: '80vh',
      overflowY: 'auto'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        marginBottom: '20px'
      }}>
        <span style={{ fontSize: '28px', color: '#ff6b6b' }}>🔥</span>
        <div>
          <h3 style={{ 
            margin: 0, 
            color: '#ff6b6b',
            fontSize: '18px'
          }}>
            3D Heatmap Controls
          </h3>
          <div style={{ 
            fontSize: '12px', 
            color: '#aaa',
            marginTop: '4px'
          }}>
            {dataStats?.totalPoints || 0} data points
          </div>
        </div>
      </div>

      {/* Controles de Vista 3D */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px'
        }}>
          <label style={{ fontWeight: '600', color: '#dfe6e9' }}>
            Camera Controls
          </label>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{
              padding: '4px 8px',
              fontSize: '10px',
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: '#aaa',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showAdvanced ? 'Simple' : 'Advanced'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <button
            onClick={goToTopView}
            style={buttonStyle('#3498db')}
          >
            Top View
          </button>
          <button
            onClick={goTo3DView}
            style={buttonStyle('#9b59b6')}
          >
            3D View
          </button>
          <button
            onClick={goToSideView}
            style={buttonStyle('#e74c3c')}
          >
            Side View
          </button>
        </div>

        {showAdvanced && (
          <>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
                Pitch: {viewInfo.pitch.toFixed(1)}°
              </label>
              <input
                type="range"
                min="0"
                max="85"
                value={viewInfo.pitch}
                onChange={(e) => changePitch(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
                Rotation: {viewInfo.bearing.toFixed(1)}°
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => rotateView(-15)} style={smallButtonStyle('#95a5a6')}>
                  ↶ -15°
                </button>
                <button onClick={() => rotateView(15)} style={smallButtonStyle('#95a5a6')}>
                  ↷ +15°
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '12px' }}>
                  Auto Rotation {isAnimating ? '🟢' : '⚫'}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isAnimating ? (
                    <button onClick={stopAnimation} style={smallButtonStyle('#e74c3c')}>
                      Stop
                    </button>
                  ) : (
                    <button onClick={startRotationAnimation} style={smallButtonStyle('#2ecc71')}>
                      Start
                    </button>
                  )}
                  <input
                    type="range"
                    min="0.1"
                    max="3"
                    step="0.1"
                    value={animationSpeed}
                    onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                    style={{ width: '60px' }}
                  />
                  <span style={{ fontSize: '10px', minWidth: '30px' }}>
                    {animationSpeed.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Controles del Heatmap */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', color: '#dfe6e9' }}>
          Heatmap Settings
        </label>

        <div style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
            <span>Cell Radius: {radius}m</span>
            <button
              onClick={() => setRadius(presets.overview.radius)}
              style={{ fontSize: '10px', padding: '2px 6px' }}
            >
              Reset
            </button>
          </div>
          <input
            type="range"
            min="100"
            max="5000"
            step="100"
            value={radius}
            onChange={(e) => setRadius(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <div style={{ fontSize: '12px', marginBottom: '5px' }}>
            Color Scheme
          </div>
          <select
            value={colorRangeIndex}
            onChange={(e) => setColorRangeIndex(parseInt(e.target.value))}
            style={{
              width: '100%',
              padding: '6px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              borderRadius: '6px',
              fontSize: '12px'
            }}
          >
            {colorRanges.map((range, index) => (
              <option key={index} value={index} style={{ color: 'black' }}>
                {range.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <button
            onClick={() => {
              setRadius(presets.detailed.radius);
              setUpperPercentile(presets.detailed.upperPercentile);
              setCoverage(presets.detailed.coverage);
            }}
            style={presetButtonStyle('#3498db')}
          >
            Detailed
          </button>
          <button
            onClick={() => {
              setRadius(presets.overview.radius);
              setUpperPercentile(presets.overview.upperPercentile);
              setCoverage(presets.overview.coverage);
            }}
            style={presetButtonStyle('#2ecc71')}
          >
            Overview
          </button>
        </div>
      </div>

      {/* Vista Info */}
      <div style={{ 
        padding: '10px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '8px',
        fontSize: '11px',
        color: '#aaa'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <div>Pitch</div>
            <div style={{ color: 'white', fontWeight: 'bold' }}>{viewInfo.pitch.toFixed(1)}°</div>
          </div>
          <div>
            <div>Bearing</div>
            <div style={{ color: 'white', fontWeight: 'bold' }}>{viewInfo.bearing.toFixed(1)}°</div>
          </div>
          <div>
            <div>Zoom</div>
            <div style={{ color: 'white', fontWeight: 'bold' }}>{viewInfo.zoom.toFixed(1)}</div>
          </div>
          <div>
            <div>Points</div>
            <div style={{ color: 'white', fontWeight: 'bold' }}>{dataStats?.totalPoints || 0}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Estilos helpers
const buttonStyle = (color) => ({
  flex: 1,
  padding: '8px 12px',
  backgroundColor: `rgba(${hexToRgb(color)}, 0.2)`,
  border: `1px solid rgba(${hexToRgb(color)}, 0.4)`,
  borderRadius: '6px',
  color: color,
  fontSize: '12px',
  cursor: 'pointer',
  transition: 'all 0.2s'
});

const smallButtonStyle = (color) => ({
  flex: 1,
  padding: '6px 10px',
  backgroundColor: `rgba(${hexToRgb(color)}, 0.2)`,
  border: `1px solid rgba(${hexToRgb(color)}, 0.4)`,
  borderRadius: '4px',
  color: color,
  fontSize: '10px',
  cursor: 'pointer',
  transition: 'all 0.2s'
});

const presetButtonStyle = (color) => ({
  padding: '6px 10px',
  backgroundColor: `rgba(${hexToRgb(color)}, 0.1)`,
  border: `1px solid rgba(${hexToRgb(color)}, 0.3)`,
  borderRadius: '6px',
  color: color,
  fontSize: '11px',
  cursor: 'pointer',
  textAlign: 'center'
});

const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
    '255, 255, 255';
};