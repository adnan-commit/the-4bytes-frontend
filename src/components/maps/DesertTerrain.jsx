// 3D Desert Terrain Generator for SENTINEL TSA
// Creates realistic desert landscapes with sand dunes, rocky terrain, and military features

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const DesertTerrainGenerator = ({ 
  width = 800, 
  height = 600, 
  seed = 0,
  showFeatures = true,
  className = ""
}) => {
  const canvasRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(true);

  // Desert color palette
  const DESERT_COLORS = {
    sandLight: '#f0d9a8',
    sandMid: '#e6c98f',
    sandDark: '#d4b573',
    rockLight: '#a89f8e',
    rockMid: '#8c826d',
    rockDark: '#6b6252',
    vegetation: '#5d7c47',
    military: '#2a4d3f'
  };

  // Generate procedural desert terrain
  const generateDesertTerrain = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = width;
    canvas.height = height;
    
    // Clear canvas
    ctx.fillStyle = DESERT_COLORS.sandLight;
    ctx.fillRect(0, 0, width, height);
    
    // Generate base noise for terrain
    const noise = generateNoise(width, height, seed);
    
    // Draw terrain layers
    drawSandDunes(ctx, noise);
    drawRockFormations(ctx, noise);
    
    if (showFeatures) {
      drawMilitaryFeatures(ctx);
      drawVegetation(ctx, noise);
    }
    
    setIsGenerating(false);
  };

  // Simple 2D noise generation
  const generateNoise = (w, h, s) => {
    const noise = [];
    for (let y = 0; y < h; y++) {
      const row = [];
      for (let x = 0; x < w; x++) {
        // Combine multiple noise frequencies for natural look
        let value = 0;
        value += simplexNoise(x * 0.01 + s, y * 0.01) * 0.5;
        value += simplexNoise(x * 0.02 + s, y * 0.02) * 0.25;
        value += simplexNoise(x * 0.04 + s, y * 0.04) * 0.125;
        row.push(value);
      }
      noise.push(row);
    }
    return noise;
  };

  // Simplified simplex-like noise
  const simplexNoise = (x, y) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    
    x -= Math.floor(x);
    y -= Math.floor(y);
    
    const u = fade(x);
    const v = fade(y);
    
    const a = permutation[X] + Y;
    const b = permutation[X + 1] + Y;
    
    return lerp(v, 
      lerp(u, grad(permutation[a], x, y), grad(permutation[b], x - 1, y)),
      lerp(u, grad(permutation[a + 1], x, y - 1), grad(permutation[b + 1], x - 1, y - 1))
    );
  };

  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => b + a * (t - b);
  const grad = (hash, x, y) => {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : 0;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  };

  // Permutation table for noise
  const permutation = [];
  for (let i = 0; i < 256; i++) {
    permutation[i] = i;
  }
  // Shuffle
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [permutation[i], permutation[j]] = [permutation[j], permutation[i]];
  }
  for (let i = 0; i < 256; i++) {
    permutation[i + 256] = permutation[i];
  }

  // Draw sand dune formations
  const drawSandDunes = (ctx, noise) => {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const noiseValue = noise[y][x];
        
        // Create layered sand colors based on elevation
        let sandColor;
        if (noiseValue > 0.3) {
          sandColor = DESERT_COLORS.sandLight; // Crest
        } else if (noiseValue > 0.1) {
          sandColor = DESERT_COLORS.sandMid;   // Mid-slope
        } else if (noiseValue > -0.1) {
          sandColor = DESERT_COLORS.sandDark;  // Base/shadow
        } else {
          sandColor = DESERT_COLORS.sandMid;   // Valley
        }
        
        const rgb = hexToRgb(sandColor);
        data[idx] = rgb.r;     // R
        data[idx + 1] = rgb.g; // G
        data[idx + 2] = rgb.b; // B
        data[idx + 3] = 255;   // A
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
  };

  // Draw rocky formations
  const drawRockFormations = (ctx, noise) => {
    ctx.globalCompositeOperation = 'overlay';
    
    for (let y = 0; y < height; y += 10) {
      for (let x = 0; x < width; x += 10) {
        const noiseValue = noise[y] && noise[y][x] ? noise[y][x] : 0;
        
        if (noiseValue > 0.4) { // Rock formations in high areas
          const rockSize = 5 + Math.random() * 15;
          const rockHeight = noiseValue * 30;
          
          // Draw layered rocks
          ctx.fillStyle = DESERT_COLORS.rockDark;
          ctx.beginPath();
          ctx.ellipse(x, y, rockSize, rockSize * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = DESERT_COLORS.rockMid;
          ctx.beginPath();
          ctx.ellipse(x, y - rockHeight * 0.3, rockSize * 0.8, rockSize * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = DESERT_COLORS.rockLight;
          ctx.beginPath();
          ctx.ellipse(x, y - rockHeight * 0.6, rockSize * 0.6, rockSize * 0.3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    
    ctx.globalCompositeOperation = 'source-over';
  };

  // Draw military tactical features
  const drawMilitaryFeatures = (ctx) => {
    // Military roads/tracks
    ctx.strokeStyle = DESERT_COLORS.military;
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 5]);
    
    // Main tactical route
    ctx.beginPath();
    ctx.moveTo(50, height - 100);
    ctx.lineTo(width - 50, 100);
    ctx.stroke();
    
    // Secondary routes
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(100, height - 50);
    ctx.lineTo(width - 100, 50);
    ctx.stroke();
    
    // Checkpoints/bases
    drawMilitaryBase(ctx, 150, height - 150);
    drawMilitaryBase(ctx, width - 200, 200);
    
    // Reset line style
    ctx.setLineDash([]);
  };

  // Draw military base structures
  const drawMilitaryBase = (ctx, x, y) => {
    // Perimeter fence
    ctx.strokeStyle = DESERT_COLORS.military;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 3]);
    ctx.strokeRect(x - 30, y - 25, 60, 50);
    
    // Main building
    ctx.fillStyle = DESERT_COLORS.rockMid;
    ctx.fillRect(x - 15, y - 10, 30, 20);
    
    // Antenna/radar tower
    ctx.strokeStyle = DESERT_COLORS.military;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x, y - 25);
    ctx.stroke();
    
    // Radar dish
    ctx.beginPath();
    ctx.arc(x, y - 25, 5, 0, Math.PI, true);
    ctx.stroke();
    
    ctx.setLineDash([]);
  };

  // Draw sparse desert vegetation
  const drawVegetation = (ctx, noise) => {
    ctx.fillStyle = DESERT_COLORS.vegetation;
    
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const noiseValue = noise[Math.floor(y)] && noise[Math.floor(y)][Math.floor(x)] 
        ? noise[Math.floor(y)][Math.floor(x)] 
        : 0;
      
      // Vegetation grows in lower areas (water collection)
      if (noiseValue < 0.1 && noiseValue > -0.2) {
        const plantSize = 2 + Math.random() * 3;
        
        // Simple shrub shape
        ctx.beginPath();
        ctx.arc(x, y, plantSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Stem
        ctx.fillRect(x - 0.5, y, 1, plantSize * 2);
      }
    }
  };

  // Utility function
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  // Generate terrain on mount
  useEffect(() => {
    generateDesertTerrain();
  }, [width, height, seed]);

  return (
    <div className={`relative ${className}`}>
      {isGenerating && (
        <div className="absolute inset-0 flex items-center justify-center bg-tactical-900/50 z-10">
          <div className="text-gray-300">Generating Desert Terrain...</div>
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full rounded-lg"
        style={{ 
          background: DESERT_COLORS.sandLight,
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)'
        }}
      />
    </div>
  );
};

// Enhanced 3D Desert Map Component
export const DesertTacticalMap = ({ 
  children,
  className = "",
  showGrid = true,
  showOverlays = true
}) => {
  const [seed, setSeed] = useState(Math.random() * 1000);
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* 3D Desert Background */}
      <DesertTerrainGenerator 
        width={800}
        height={600}
        seed={seed}
        showFeatures={true}
        className="absolute inset-0"
      />
      
      {/* Tactical Grid Overlay */}
      {showGrid && (
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ 
            backgroundImage: `
              linear-gradient(rgba(100, 150, 100, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(100, 150, 100, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      )}
      
      {/* Tactical Overlays */}
      {showOverlays && (
        <>
          {/* Operational Area Boundary */}
          <div 
            className="absolute border-2 border-blue-400/40 rounded-lg pointer-events-none"
            style={{ 
              left: '15%', 
              top: '20%', 
              width: '70%', 
              height: '60%',
              background: 'radial-gradient(circle, rgba(30, 144, 255, 0.1) 0%, transparent 70%)'
            }}
          />
          
          {/* Geofence Boundaries */}
          <div 
            className="absolute border border-white/30 rounded pointer-events-none"
            style={{ 
              left: '10%', 
              top: '15%', 
              width: '80%', 
              height: '70%'
            }}
          />
        </>
      )}
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 pointer-events-none" />
      
      {/* Children (Units, Markers, etc.) */}
      <div className="absolute inset-0">
        {children}
      </div>
    </div>
  );
};

export default DesertTacticalMap;