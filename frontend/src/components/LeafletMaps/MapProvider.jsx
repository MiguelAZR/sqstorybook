 import React,{ createContext, useContext} from "react";
import {MapState} from "./MapState"

const MapContext = createContext(null);

export function MapProvider ({ children }) {
    const mapState = MapState();

    return (
        <MapContext.Provider value={mapState}>
            {children}
        </MapContext.Provider>
    );
}

export function useMap() {
    const context = useContext(MapContext);
    if (!context) {
        throw new Error("useMap must be used within a MapProvider");
    }
    return context;
}