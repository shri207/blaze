import React from 'react';
import { ThreeBottleCanvas } from './ThreeBottleCanvas';

interface BottleRenderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showHotspots?: boolean;
  interactiveTilt?: boolean;
  autoRotate?: boolean;
  showControls?: boolean;
  lightingPreset?: 'cinematic' | 'inferno' | 'obsidian' | 'ember';
}

export const BottleRender: React.FC<BottleRenderProps> = ({
  className = "",
  size = "hero",
  interactiveTilt = true,
  autoRotate = false,
  showControls = false,
  lightingPreset = 'cinematic'
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* 3D WebGL Three.js Photorealistic Bottle Engine */}
      <ThreeBottleCanvas
        size={size}
        interactive={interactiveTilt}
        autoRotate={autoRotate}
        showControls={showControls}
        lightingPreset={lightingPreset}
        showParticles={true}
      />
    </div>
  );
};
