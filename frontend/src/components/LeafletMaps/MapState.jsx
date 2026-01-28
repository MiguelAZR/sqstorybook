
export function MapState() {

    const puntosInteres = [
        {
        nombre: "Zócalo de la Ciudad de México",
        posicion: [19.4326, -99.1332],
        descripcion: "Plaza principal y corazón histórico de la ciudad"
        },
        {
        nombre: "Ángel de la Independencia",
        posicion: [19.4270, -99.1676],
        descripcion: "Monumento emblemático en Paseo de la Reforma"
        },
        {
        nombre: "Museo Nacional de Antropología",
        posicion: [19.4260, -99.1862],
        descripcion: "Uno de los museos más importantes del mundo"
        },
        {
        nombre: "Basílica de Guadalupe",
        posicion: [19.4848, -99.1172],
        descripcion: "Santuario religioso más visitado de América"
        },
        {
        nombre: "Universidad Nacional Autónoma de México",
        posicion: [19.3328, -99.1885],
        descripcion: "Campus central de la UNAM, Patrimonio Cultural de la Humanidad"
        }
  ];

    const fillBlueOptions = { 
        fillColor: 'blue',
        color: 'blue',
        fillOpacity: 0.2,
        weight: 2
    };

    const greenOptions = { 
        color: 'green', 
        fillColor: 'green',
        fillOpacity: 0.3,
        weight: 3
    };

    const redOptions = {
        color: 'red',
        fillColor: 'red', 
        fillOpacity: 0.1,
        weight: 4
    };

  const centerMexMap = [24.527135, -105.448096];
  const centerLondonMap = [51.505000, -0.090000];
  const zoomMexMap = 5;
  const zoomLondonMap = 13;

  return { 
    centerMexMap,
    centerLondonMap,
    zoomMexMap,
    zoomLondonMap,
    puntosInteres, 
    fillBlueOptions,
    greenOptions,
    redOptions
  };

}

