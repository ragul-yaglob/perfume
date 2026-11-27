import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Float, Cylinder } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { BottleModel } from '../PerfumeBottle/BottleModel';

interface PerfumeSceneProps {
  fragranceId: string;
  autoRotate?: boolean;
  lightingPreset?: 'noir' | 'golden' | 'studio';
  className?: string;
  onResetControls?: (resetFn: () => void) => void;
}

function StudioLights({ preset }: { preset: 'noir' | 'golden' | 'studio' }) {
  if (preset === 'golden') {
    return (
      <>
        <ambientLight intensity={0.45} color="#faecd7" />
        {/* Warm Golden Key Light */}
        <directionalLight position={[4, 5, 4.5]} intensity={2.6} color="#ffe2b3" castShadow />
        {/* Amber Rim Light */}
        <directionalLight position={[-4.5, 3, -3.5]} intensity={2.0} color="#d6b477" />
        {/* Warm Bounce from underneath */}
        <pointLight position={[0, -2, 2.5]} intensity={1.0} color="#a66a27" />
        <spotLight position={[0, 6.5, 1.5]} intensity={2.4} angle={0.55} penumbra={0.8} color="#ffffff" />
      </>
    );
  }

  if (preset === 'studio') {
    return (
      <>
        <ambientLight intensity={0.65} color="#ffffff" />
        {/* High-Key Studio Key Light */}
        <directionalLight position={[3.5, 5.5, 3.5]} intensity={2.4} color="#ffffff" castShadow />
        {/* Soft Platinum Fill */}
        <directionalLight position={[-3.5, 3.5, -2.5]} intensity={1.5} color="#e8cf9e" />
        {/* Top Rim */}
        <pointLight position={[0, 4, 3]} intensity={1.2} color="#ffffff" />
        <spotLight position={[0, 6, 0]} intensity={2.0} angle={0.6} penumbra={1} color="#ffffff" />
      </>
    );
  }

  // Default: Dramatic Midnight Noir
  return (
    <>
      <ambientLight intensity={0.3} color="#181818" />
      {/* Dramatic Warm Specular Key Light */}
      <directionalLight position={[3.5, 5, 4]} intensity={2.8} color="#fff1d6" castShadow />
      {/* Razor-sharp Champagne Rim Light */}
      <directionalLight position={[-4.5, 3.5, -4]} intensity={2.4} color="#d6b477" />
      {/* Seductive Dark Gold Underlight */}
      <directionalLight position={[0, -3.5, -2]} intensity={1.0} color="#a66a27" />
      {/* Focus Spot for Crystal Facets */}
      <spotLight position={[0, 5.5, 0.5]} intensity={2.2} angle={0.45} penumbra={1} color="#ffffff" />
    </>
  );
}

/**
 * Luxury Circular Display Pedestal
 */
function DisplayPedestal() {
  const obsidianMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0e0e0e',
        roughness: 0.12,
        metalness: 0.85,
      }),
    []
  );

  const goldRimMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D6B477',
        roughness: 0.22,
        metalness: 0.95,
      }),
    []
  );

  return (
    <group position={[0, -1.25, 0]}>
      {/* Main Obsidian Top Stage */}
      <Cylinder args={[2.5, 2.5, 0.08, 64]} material={obsidianMat} />
      {/* Champagne Gold Outer Rim */}
      <Cylinder args={[2.54, 2.54, 0.04, 64]} position={[0, -0.03, 0]} material={goldRimMat} />
      {/* Lower Recessed Base Ring */}
      <Cylinder args={[2.4, 2.4, 0.06, 64]} position={[0, -0.07, 0]} material={obsidianMat} />
    </group>
  );
}

export const PerfumeScene: React.FC<PerfumeSceneProps> = ({
  fragranceId,
  autoRotate = true,
  lightingPreset = 'noir',
  className = '',
  onResetControls,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  React.useEffect(() => {
    if (onResetControls && controlsRef.current) {
      onResetControls(() => {
        controlsRef.current?.reset();
      });
    }
  }, [onResetControls]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0.45, 4.8], fov: 40 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <StudioLights preset={lightingPreset} />

          {/* Gentle Luxury Float with slight oscillation */}
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.15}>
            <BottleModel fragranceId={fragranceId} autoRotate={autoRotate} />
          </Float>

          {/* Display Pedestal Stage */}
          <DisplayPedestal />

          {/* Luxury Soft Contact Shadows */}
          <ContactShadows
            position={[0, -1.24, 0]}
            opacity={0.78}
            scale={5.5}
            blur={2.6}
            far={3.8}
            color="#000000"
          />

          {/* HDR Environment Reflections for Metallic Cap & Optical Crystal */}
          <Environment preset="city" environmentIntensity={0.75} />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            enableZoom={true}
            minDistance={3.2}
            maxDistance={6.8}
            minPolarAngle={Math.PI / 4.2}
            maxPolarAngle={Math.PI / 1.72}
            dampingFactor={0.05}
            rotateSpeed={0.75}
            touches={{
              ONE: THREE.TOUCH.ROTATE,
              TWO: THREE.TOUCH.DOLLY_PAN,
            }}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
