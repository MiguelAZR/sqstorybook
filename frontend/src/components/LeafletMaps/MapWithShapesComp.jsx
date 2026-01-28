import React from 'react'
import { 
  MapContainer, 
  TileLayer, 
  LayerGroup, 
  FeatureGroup, 
  Circle, 
  Rectangle, 
  Popup 
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import {useMap} from "./MapProvider"

export function MapWithShapesComp() {
  const { centerLondonMap, zoomLondonMap, fillBlueOptions, greenOptions, redOptions } = useMap();

  return (
    <div style={{ height: '500px', width: '100%' }}>
          <MapContainer 
            center={centerLondonMap}
            zoom={zoomLondonMap} 
            scrollWheelZoom={true}
            style={{ height: '100%', width: '100%' }}
          >
            {/* Capa base del mapa */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
    
            {/* Grupo de capas simple */}
            <LayerGroup>
              <Circle 
                center={centerLondonMap} 
                pathOptions={fillBlueOptions} 
                radius={500} 
              >
                <Popup>
                  Círculo azul <br />
                  Radio: 500 metros
                </Popup>
              </Circle>
            </LayerGroup>
    
            {/* Grupo de características con popup grupal */}
            <FeatureGroup pathOptions={greenOptions}>
              <Popup>
                <strong>Grupo de Figuras Verdes</strong><br />
                Este popup pertenece a todo el grupo
              </Popup>
              <Circle 
                center={[51.51, -0.06]} 
                radius={300} 
              />
              <Rectangle 
                bounds={[
                  [51.49, -0.08],
                  [51.5, -0.06]
                ]} 
              />
            </FeatureGroup>
    
            {/* Grupo adicional con figuras rojas */}
            <FeatureGroup pathOptions={redOptions}>
              <Popup>
                <strong>Área de Interés Especial</strong><br />
                Zona de alta prioridad
              </Popup>
              <Circle 
                center={[51.503, -0.12]} 
                radius={200} 
              />
              <Rectangle 
                bounds={[
                  [51.507, -0.095],
                  [51.512, -0.085]
                ]} 
              />
            </FeatureGroup>

          </MapContainer>
        </div>
  )
}
