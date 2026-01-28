import React from 'react';

export const LoadingComp = () => {
  return (
    <div style={{ 
      height: '500px', 
      width: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        fontSize: '24px',
        fontWeight: 'bold',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        Loading Map Data...
      </div>
      
      <div style={{
        width: '200px',
        height: '4px',
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: '2px',
        overflow: 'hidden',
        marginBottom: '15px'
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'white',
          animation: 'loading 1.5s ease-in-out infinite',
          borderRadius: '2px'
        }} />
      </div>
      
      <div style={{
        fontSize: '14px',
        opacity: 0.8,
        textAlign: 'center',
        maxWidth: '300px'
      }}>
        Fetching data...
      </div>

      <style>
        {`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}
      </style>
    </div>
  );
};