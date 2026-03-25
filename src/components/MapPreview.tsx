import React, { useEffect, useRef } from 'react'; // 1. Added useRef
import Map, { Marker, MapRef } from 'react-map-gl/maplibre'; // 1. Added MapRef
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import 'maplibre-gl/dist/maplibre-gl.css';

export const MapPreview = () => {
  // 2. DEFINE THE REF HERE
  const mapRef = useRef<MapRef>(null); 

  const { cities, selectedCity } = useSelector((state: RootState) => state.city);

  // 3. USE THE REF IN THE EFFECT
  useEffect(() => {
    if (selectedCity && mapRef.current) {
      mapRef.current.flyTo({
        center: [selectedCity.lng, selectedCity.lat],
        zoom: 10,
        duration: 2000,
        essential: true
      });
    }
  }, [selectedCity]);

  return (
    /* 1. OUTER WRAPPER: Handles the Borders, Rounded Corners, and Shadow */
    <div className="rounded-2xl border-2 border-slate-200 shadow-sm overflow-hidden">
      
      {/* 2. INNER CONTAINER: Purely for the Map (No complex Tailwind here) */}
      <div style={{ width: '100%', height: '400px', position: 'relative' }}>
        <Map
          ref={mapRef}
          trackResize={true}
          initialViewState={{ longitude: 0, latitude: 20, zoom: 1 }}
          mapStyle="https://tiles.openfreemap.org/styles/liberty"
          style={{ width: '50%', height: '100%' }}
        >
          {cities.map((city) => (
            <Marker key={city.id} longitude={city.lng} latitude={city.lat}>
              <div className={`text-2xl transition-all ${selectedCity?.id === city.id ? 'scale-150' : 'scale-100'}`}>
                📍
              </div>
            </Marker>
        ))}
        </Map>
      </div>
    </div>
  );
};