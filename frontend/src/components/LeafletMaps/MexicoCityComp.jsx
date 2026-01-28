import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import {useMap} from "./MapProvider";
import 'leaflet/dist/leaflet.css';

export function MexicoCityComp() {
    const { puntosInteres, centerMexMap, zoomMexMap } = useMap();

    return(
        <div style={{ height: '500px', width: '100%', position: 'relative' }}>
            <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                background: 'white',
                padding: '8px 12px',
                borderRadius: '5px',
                zIndex: 1000,
                fontWeight: 'bold'
            }}>
                🗺️ Ciudad de México
            </div>

            <MapContainer
                center={centerMexMap}
                zoom={zoomMexMap}
                scrollWheelZoom
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {puntosInteres.map((punto, index) => (
                <Marker key={index} position={punto.posicion}>
                    <Popup>
                    <h3>{punto.nombre}</h3>
                    <p>{punto.descripcion}</p>
                    </Popup>
                </Marker>
                ))}

            </MapContainer>
        </div>
    )
}