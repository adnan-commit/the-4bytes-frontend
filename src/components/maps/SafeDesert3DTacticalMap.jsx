import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, ErrorBoundary } from '@react-three/drei';
import * as THREE from 'three';

// Desert terrain geometry generator
const DesertTerrain = ({ selectedSoldiers }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(null);

  // Create a procedurally generated desert terrain
  const segments = 100;
  const size = 50;
  const geometry = new THREE.PlaneGeometry(size, size, segments, segments);

  // Generate desert-like height variations
  const vertices = geometry.attributes.position.array;
  for (let i = 0; i < vertices.length; i += 3) {
    const x = vertices[i];
    const y = vertices[i + 1];
    
    // Create desert dunes and variations
    let height = 0;
    height += 0.5 * Math.sin(x * 0.2) * Math.cos(y * 0.2);
    height += 0.3 * Math.sin(x * 0.5) * Math.cos(y * 0.5);
    height += 0.2 * Math.sin(x * 1.0) * Math.cos(y * 1.0);
    
    // Add some random noise for natural look
    height += (Math.random() - 0.5) * 0.1;
    
    vertices[i + 2] = height;
  }

  geometry.attributes.position.needsUpdate = true;
  geometry.computeVertexNormals();

  // Desert texture
  const material = new THREE.MeshStandardMaterial({
    color: '#d2b48c', // Sandy color
    roughness: 0.9,
    metalness: 0.1,
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      geometry={geometry}
      material={material}
      onPointerMove={(e) => {
        e.stopPropagation();
        setHovered(e.point);
      }}
      onPointerOut={() => setHovered(null)}
    >
    </mesh>
  );
};

// Unit marker component
const UnitMarker = ({ position, type, status, label, isSelected, onClick }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.002) * 0.2;
    }
  });

  const getColor = () => {
    switch (status) {
      case 'safe': return '#10b981'; // green
      case 'warning': return '#f59e0b'; // yellow
      case 'critical': return '#ef4444'; // red
      default: return '#6b7280'; // gray
    }
  };

  const getSymbol = () => {
    switch (type) {
      case 'soldier': return '👤';
      case 'tank': return '탱';
      case 'drone': return '🚁';
      case 'threat': return '⚠️';
      default: return '📍';
    }
  };

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color={getColor()} 
          emissive={hovered ? getColor() : '#000000'}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      
      {/* Billboard label */}
      <Html position={[position[0], position[1] + 1, position[2]]} center>
        <div 
          className={`px-2 py-1 rounded text-xs font-bold text-white pointer-events-none ${
            hovered ? 'bg-black/80 scale-110' : 'bg-black/60'
          } transition-all`}
          style={{ transform: 'translateY(-50%)' }}
        >
          {getSymbol()} {label}
        </div>
      </Html>
    </group>
  );
};

// Safe wrapper component for the 3D map
const Desert3DTacticalMap = ({ selectedSoldiers = null, children }) => {
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [cameraPosition, setCameraPosition] = useState([15, 15, 15]);
  const [unitData, setUnitData] = useState([
    { id: '1', type: 'soldier', position: [-5, 0.5, 5], label: 'Alpha-1', status: 'safe', callsign: 'ALPHA-1', health: 95 },
    { id: '2', type: 'soldier', position: [0, 0.5, 0], label: 'Bravo-2', status: 'warning', callsign: 'BRAVO-2', health: 65 },
    { id: '3', type: 'soldier', position: [8, 0.5, -3], label: 'Charlie-3', status: 'safe', callsign: 'CHARLIE-3', health: 88 },
    { id: '4', type: 'tank', position: [-2, 0.5, -8], label: 'Tank-01', status: 'critical', callsign: 'TANK-01', health: 25 },
    { id: '5', type: 'drone', position: [10, 3, 10], label: 'Drone-01', status: 'safe', callsign: 'DRONE-01', health: 100 },
    { id: '6', type: 'threat', position: [-8, 0.5, -5], label: 'Threat-01', status: 'critical', calls: 'THREAT-01', health: 100 },
  ]);

  // Filter units based on selected soldiers
  const filteredUnits = selectedSoldiers && selectedSoldiers.length > 0 
    ? unitData.filter(unit => 
        unit.type !== 'soldier' || selectedSoldiers.includes(unit.id)
      )
    : unitData;

  // Animation for the entire scene
  useFrame((state) => {
    // Slow rotation of the entire scene for dynamic effect
    state.camera.position.x = cameraPosition[0] + Math.sin(state.clock.elapsedTime * 0.1) * 2;
    state.camera.position.z = cameraPosition[2] + Math.cos(state.clock.elapsedTime * 0.1) * 2;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-sky-900 to-orange-900">
      <Canvas shadows camera={{ position: cameraPosition, fov: 60 }}>
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 10, 0]} intensity={0.5} />
        
        {/* Desert Terrain */}
        <DesertTerrain selectedSoldiers={selectedSoldiers} />
        
        {/* Unit Markers */}
        {filteredUnits.map(unit => (
          <UnitMarker
            key={unit.id}
            position={unit.position}
            type={unit.type}
            status={unit.status}
            label={unit.label}
            isSelected={selectedUnit?.id === unit.id}
            onClick={() => setSelectedUnit(unit)}
          />
        ))}
        
        {/* Sky */}
        <mesh>
          <sphereGeometry args={[100, 32, 32]} />
          <meshBasicMaterial color="#87CEEB" side={THREE.BackSide} />
        </mesh>
        
        {/* Controls */}
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={50}
        />
      </Canvas>
      
      {/* Unit Info Panel */}
      {selectedUnit && (
        <div className="absolute bottom-4 left-4 bg-tactical-800/90 backdrop-blur-sm rounded-lg p-4 border border-tactical-600/50 min-w-[280px] z-10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-100">Unit Details</h3>
            <button 
              onClick={() => setSelectedUnit(null)}
              className="text-tactical-200 hover:text-gray-100 text-sm"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-tactical-200 mb-1">Callsign</p>
              <p className="text-gray-100 font-medium">{selectedUnit.callsign}</p>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Type</p>
              <p className="text-gray-100 font-medium capitalize">{selectedUnit.type}</p>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Status</p>
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                selectedUnit.status === 'safe' ? 'bg-status-safe/20 text-status-safe' :
                selectedUnit.status === 'warning' ? 'bg-status-warning/20 text-status-warning' :
                'bg-status-critical/20 text-status-critical'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  selectedUnit.status === 'safe' ? 'bg-status-safe' :
                  selectedUnit.status === 'warning' ? 'bg-status-warning' :
                  'bg-status-critical'
                }`}></div>
                {selectedUnit.status.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-tactical-200 mb-1">Health</p>
              <p className="text-gray-100 font-medium">{selectedUnit.health}%</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Controls Info */}
      <div className="absolute top-4 right-4 bg-tactical-800/80 backdrop-blur-sm rounded-lg p-3 border border-tactical-600/50 text-xs text-gray-200">
        <div className="mb-2 font-semibold">Controls:</div>
        <div>• Left Click + Drag: Rotate</div>
        <div>• Right Click + Drag: Pan</div>
        <div>• Scroll: Zoom</div>
      </div>
      
      {children}
    </div>
  );
};

// Error boundary wrapper to catch any 3D rendering errors
const Desert3DTacticalMapWithErrorBoundary = ({ selectedSoldiers = null, children }) => {
  return (
    <ErrorBoundary
      fallback={
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border border-panel-border flex items-center justify-center">
          <div className="text-center p-6">
            <div className="text-2xl font-bold text-gray-200 mb-2">3D Tactical Map</div>
            <div className="text-gray-400 text-sm mb-4">Failed to load 3D terrain</div>
            <div className="text-gray-500 text-xs max-w-md">
              The 3D map encountered an error. This may be due to unsupported graphics hardware or WebGL issues.
            </div>
          </div>
        </div>
      }
    >
      <Suspense fallback={
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border border-panel-border flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-200 mb-2">3D Tactical Map</div>
            <div className="text-gray-400 text-sm">Loading 3D terrain...</div>
          </div>
        </div>
      }>
        <Desert3DTacticalMap selectedSoldiers={selectedSoldiers} children={children} />
      </Suspense>
    </ErrorBoundary>
  );
};

export default Desert3DTacticalMapWithErrorBoundary;