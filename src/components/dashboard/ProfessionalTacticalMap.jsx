import { useState, useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// IMPORTANT: Add your Mapbox access token
// mapboxgl.accessToken = 'YOUR_MAPBOX_ACCESS_TOKEN';

const ProfessionalTacticalMap = ({ 
  center = [-97.7431, 30.2672], // Austin, TX as default
  zoom = 12,
  children,
  className = "",
  showControls = true
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (map.current) return; // initialize map only once

    // Configure Mapbox for tactical styling
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          'satellite': {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            ],
            tileSize: 256
          },
          'terrain': {
            type: 'vector',
            url: 'mapbox://mapbox.mapbox-terrain-v2'
          }
        },
        layers: [
          // Base satellite imagery (darkened)
          {
            id: 'satellite-base',
            type: 'raster',
            source: 'satellite',
            paint: {
              'raster-opacity': 0.7,
              'raster-brightness-min': 0.3,
              'raster-brightness-max': 0.8,
              'raster-saturation': -0.3,
              'raster-contrast': 0.2
            }
          },
          
          // Water features (enhanced)
          {
            id: 'water',
            type: 'fill',
            source: 'terrain',
            'source-layer': 'water',
            paint: {
              'fill-color': '#40a4df',
              'fill-opacity': 0.8
            }
          },
          
          // Roads (muted)
          {
            id: 'roads',
            type: 'line',
            source: 'terrain',
            'source-layer': 'road',
            paint: {
              'line-color': '#b4aa9e',
              'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3],
              'line-opacity': 0.7
            }
          },
          
          // Urban areas (darkened)
          {
            id: 'urban',
            type: 'fill',
            source: 'terrain',
            'source-layer': 'landuse',
            filter: ['==', 'class', 'urban'],
            paint: {
              'fill-color': '#646464',
              'fill-opacity': 0.6
            }
          },
          
          // Forest areas (enhanced)
          {
            id: 'forest',
            type: 'fill',
            source: 'terrain',
            'source-layer': 'landuse',
            filter: ['==', 'class', 'wood'],
            paint: {
              'fill-color': '#327846',
              'fill-opacity': 0.7
            }
          },
          
          // Contour lines
          {
            id: 'contours',
            type: 'line',
            source: 'terrain',
            'source-layer': 'contour',
            paint: {
              'line-color': '#233f2d',
              'line-width': 1,
              'line-opacity': 0.4
            }
          }
        ]
      },
      center: center,
      zoom: zoom,
      attributionControl: false,
      dragRotate: false,
      touchZoomRotate: false
    });

    // Add tactical styling
    map.current.on('load', () => {
      setMapLoaded(true);
      
      // Add vignette effect overlay
      const vignette = document.createElement('div');
      vignette.className = 'map-vignette';
      vignette.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%);
        pointer-events: none;
        z-index: 10;
      `;
      mapContainer.current.appendChild(vignette);

      // Add grid overlay
      const grid = document.createElement('div');
      grid.className = 'map-grid';
      grid.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: 
          linear-gradient(rgba(100, 150, 100, 0.2) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100, 150, 100, 0.2) 1px, transparent 1px);
        background-size: 50px 50px;
        opacity: 0.2;
        pointer-events: none;
        z-index: 5;
      `;
      mapContainer.current.appendChild(grid);
    });

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  // Tactical map controls
  const zoomIn = () => map.current?.zoomIn();
  const zoomOut = () => map.current?.zoomOut();

  return (
    <div className={`relative ${className}`}>
      <div 
        ref={mapContainer} 
        className="w-full h-full rounded-lg overflow-hidden"
        style={{ background: '#1a2d1f' }}
      />
      
      {/* Custom tactical controls */}
      {showControls && mapLoaded && (
        <>
          {/* Zoom Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-2 border border-tactical-600/50 z-10">
            <button 
              onClick={zoomIn}
              className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
            >
              +
            </button>
            <button 
              onClick={zoomOut}
              className="w-8 h-8 flex items-center justify-center bg-tactical-700 hover:bg-tactical-600 rounded text-gray-200 font-bold transition-colors"
            >
              −
            </button>
          </div>

          {/* Scale Indicator */}
          <div className="absolute bottom-4 left-4 bg-tactical-800/90 backdrop-blur-sm rounded px-3 py-2 border border-tactical-600/50 text-xs text-gray-300 z-10">
            <div className="flex items-center gap-2">
              <div className="w-16 h-1 bg-gray-400" />
              <span>500m</span>
            </div>
          </div>

          {/* Tactical Overlays Toggle */}
          <div className="absolute top-4 left-4 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-3 border border-tactical-600/50 z-10">
            <h3 className="text-xs font-semibold text-gray-200 mb-2">OVERLAYS</h3>
            <div className="space-y-2 text-xs">
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" defaultChecked className="rounded" />
                <span>Grid</span>
              </label>
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" defaultChecked className="rounded" />
                <span>Geofence</span>
              </label>
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" className="rounded" />
                <span>Radar Zones</span>
              </label>
            </div>
          </div>
        </>
      )}

      {/* Children (markers, units, etc.) */}
      {mapLoaded && children && (
        <div className="absolute inset-0 z-20 pointer-events-none">
          {children}
        </div>
      )}
    </div>
  );
};

export default ProfessionalTacticalMap;