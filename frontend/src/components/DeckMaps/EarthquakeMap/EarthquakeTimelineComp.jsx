import React, { useState, useEffect } from 'react';
import { useEarthquakeTime } from './EarthquakeTimeProvider';
import { useEarthquakeData } from './EarthquakeDataProvider';

export const EarthquakeTimelineComp = () => {
  const {
    timeFilter,
    currentTime,
    isPlaying,
    animationSpeed,
    timeRange,
    playAnimation,
    pauseAnimation,
    resetTime,
    setFilterRange,
    setAnimationSpeed,
    formatTimeLabel,
    formatFullDate,
    getTimeProgress,
    getFilteredStats
  } = useEarthquakeTime();
  
  const { stats } = useEarthquakeData();
  const [localTime, setLocalTime] = useState(currentTime);
  const [showSettings, setShowSettings] = useState(false);
  
  // Sincronizar tiempo local
  useEffect(() => {
    setLocalTime(currentTime);
  }, [currentTime]);
  
  const filteredStats = getFilteredStats();
  const progress = getTimeProgress();
  
  if (!timeRange || timeRange[0] === timeRange[1]) return null;
  
  return (
    <div className="earthquake-timeline" style={{
      position: 'absolute',
      bottom: '20px',
      left: '80%',
      transform: 'translateX(-50%)',
      background: 'rgba(0, 0, 0, 0.92)',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      minWidth: '500px',
      maxWidth: '800px',
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Encabezado */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        paddingBottom: '15px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '24px', color: '#ff6b6b' }}>⏳</span>
          <div>
            <h3 style={{ margin: 0, color: '#ff6b6b', fontSize: '18px' }}>
              Earthquake Timeline
            </h3>
            <div style={{ fontSize: '12px', color: '#aaa', marginTop: '4px' }}>
              Filter earthquakes by time period
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={isPlaying ? pauseAnimation : playAnimation}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: '6px',
              background: isPlaying ? '#ff6b6b' : '#51cf66',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.opacity = '0.9'}
            onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            {isPlaying ? (
              <>⏸️ Pause</>
            ) : (
              <>▶️ Play</>
            )}
          </button>
          
          <button
            onClick={resetTime}
            style={{
              padding: '8px 16px',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '6px',
              background: 'transparent',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Reset
          </button>
          
          <button
            onClick={() => setShowSettings(!showSettings)}
            style={{
              padding: '8px 16px',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '6px',
              background: 'transparent',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ⚙️
          </button>
        </div>
      </div>
      
      {/* Información de tiempo */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '15px',
        marginBottom: '20px',
        background: 'rgba(255,255,255,0.05)',
        padding: '15px',
        borderRadius: '8px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '4px' }}>
            Start Time
          </div>
          <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
            {formatTimeLabel(timeRange[0])}
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '4px' }}>
            Current Time
          </div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#74b9ff' }}>
            {formatTimeLabel(currentTime)}
          </div>
          <div style={{ fontSize: '10px', color: '#aaa', marginTop: '4px' }}>
            {formatFullDate(currentTime)}
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '4px' }}>
            End Time
          </div>
          <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
            {formatTimeLabel(timeRange[1])}
          </div>
        </div>
      </div>
      
      {/* Slider principal */}
      <div style={{ marginBottom: '15px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '8px',
          fontSize: '12px',
          color: '#aaa'
        }}>
          <span>Time Filter: {formatTimeLabel(timeFilter[0])} - {formatTimeLabel(timeFilter[1])}</span>
          <span>{progress.toFixed(1)}% complete</span>
        </div>
        
        <div style={{ position: 'relative' }}>
          {/* Barra de progreso */}
          <div style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '3px',
            position: 'relative'
          }}>
            {/* Rango de tiempo mostrado */}
            <div style={{
              position: 'absolute',
              left: `${((timeFilter[0] - timeRange[0]) / (timeRange[1] - timeRange[0])) * 100}%`,
              width: `${((timeFilter[1] - timeFilter[0]) / (timeRange[1] - timeRange[0])) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #74b9ff, #0984e3)',
              borderRadius: '3px'
            }} />
            
            {/* Indicador de tiempo actual */}
            <div style={{
              position: 'absolute',
              left: `${progress}%`,
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '12px',
              height: '12px',
              background: '#ff6b6b',
              borderRadius: '50%',
              boxShadow: '0 0 10px #ff6b6b'
            }} />
          </div>
          
          {/* Input para tiempo actual */}
          <input
            type="range"
            min={timeRange[0]}
            max={timeRange[1]}
            value={localTime}
            onChange={(e) => {
              const newTime = Number(e.target.value);
              setLocalTime(newTime);
              setFilterRange(timeRange[0], newTime);
            }}
            onMouseUp={() => {
              setFilterRange(timeRange[0], localTime);
            }}
            style={{
              position: 'absolute',
              top: '-2px',
              left: '0',
              width: '100%',
              height: '10px',
              opacity: '0',
              cursor: 'pointer'
            }}
          />
        </div>
      </div>
      
      {/* Estadísticas de filtro */}
      {filteredStats && (
        <div style={{ 
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '15px'
        }}>
          <div style={{ 
            fontSize: '12px', 
            fontWeight: '600',
            color: '#aaa',
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Showing {filteredStats.count} earthquakes ({filteredStats.percentage}% of total)
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <div style={{ fontSize: '11px', color: '#aaa' }}>Max Magnitude</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#ff6b6b' }}>
                {filteredStats.maxMagnitude.toFixed(1)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#aaa' }}>Average Magnitude</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f1c40f' }}>
                {filteredStats.avgMagnitude.toFixed(1)}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Configuración avanzada */}
      {showSettings && (
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '15px',
          marginTop: '15px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '10px', color: '#aaa' }}>
            Animation Settings
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '5px' }}>
                Speed: {Math.round(animationSpeed / MS_PER_DAY)} days per second
              </div>
              <input
                type="range"
                min="1"
                max="365"
                value={Math.round(animationSpeed / MS_PER_DAY)}
                onChange={(e) => setAnimationSpeed(Number(e.target.value) * MS_PER_DAY)}
                style={{
                  width: '100%',
                  height: '4px',
                  background: 'linear-gradient(90deg, #74b9ff, #0984e3)',
                  borderRadius: '2px'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '5px' }}>
              {[7, 30, 90, 365].map(days => (
                <button
                  key={days}
                  onClick={() => setAnimationSpeed(days * MS_PER_DAY)}
                  style={{
                    padding: '4px 8px',
                    border: `1px solid ${animationSpeed === days * MS_PER_DAY ? '#74b9ff' : 'rgba(255,255,255,0.2)'}`,
                    borderRadius: '4px',
                    background: animationSpeed === days * MS_PER_DAY ? 'rgba(116, 185, 255, 0.2)' : 'transparent',
                    color: 'white',
                    fontSize: '10px',
                    cursor: 'pointer'
                  }}
                >
                  {days}d
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Pie */}
      <div style={{ 
        fontSize: '10px', 
        color: '#aaa',
        textAlign: 'center',
        marginTop: '15px',
        paddingTop: '15px',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        Drag slider or click play to animate earthquake sequence
      </div>
    </div>
  );
};