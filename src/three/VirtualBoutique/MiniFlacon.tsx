import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBox, Cylinder } from '@react-three/drei';
import { BoutiqueProduct } from './boutiqueData';

interface MiniFlaconProps {
  product: BoutiqueProduct;
  isHovered: boolean;
  isInCarryBox: boolean;
  onClick: () => void;
}

export const MiniFlacon: React.FC<MiniFlaconProps> = ({
  product,
  isHovered,
  isInCarryBox,
  onClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle spin
      groupRef.current.rotation.y += delta * (isHovered ? 1.5 : 0.4);
      // Subtle hovering breathe if hovered
      if (isHovered) {
        groupRef.current.position.y = 0.95 + Math.sin(state.clock.elapsedTime * 4) * 0.04;
      } else {
        groupRef.current.position.y = 0.95;
      }
    }
  });

  const glassMat = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        transmission: 0.95,
        opacity: 1,
        transparent: true,
        roughness: 0.03,
        ior: 1.52,
        thickness: 0.8,
        specularIntensity: 1.5,
        clearcoat: 1.0,
      }),
    []
  );

  const liquidMat = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: product.liquidColor,
        transmission: 0.82,
        transparent: true,
        roughness: 0.08,
        ior: 1.38,
        thickness: 0.6,
        attenuationDistance: 0.5,
        attenuationColor: new THREE.Color(product.accentColor),
      }),
    [product]
  );

  const goldMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D6B477',
        metalness: 0.95,
        roughness: 0.22,
      }),
    []
  );

  return (
    <group
      ref={groupRef}
      position={[0, 0.95, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Outer Crystal Flacon */}
      <RoundedBox
        args={[0.38, 0.52, 0.24]}
        radius={0.03}
        smoothness={4}
        position={[0, 0, 0]}
        material={glassMat}
      />

      {/* Inner Liquid Cavity */}
      <mesh position={[0, -0.02, 0]} material={liquidMat}>
        <boxGeometry args={[0.32, 0.42, 0.18]} />
      </mesh>

      {/* Gold Collar */}
      <Cylinder
        args={[0.08, 0.08, 0.08, 24]}
        position={[0, 0.29, 0]}
        material={goldMat}
      />

      {/* Gold Rectangular Cap */}
      <RoundedBox
        args={[0.22, 0.16, 0.16]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.41, 0]}
        material={goldMat}
      />

      {/* Gold Foil Label Inset */}
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[0.26, 0.22]} />
        <meshStandardMaterial
          color="#0c0c0c"
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Aura Spotlight when Hovered */}
      {isHovered && (
        <pointLight
          position={[0, 0.5, 0]}
          color={product.accentColor}
          intensity={1.8}
          distance={1.5}
        />
      )}
    </group>
  );
};
