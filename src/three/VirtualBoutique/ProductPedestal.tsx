import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Text, Ring } from '@react-three/drei';
import { BoutiqueProduct } from './boutiqueData';
import { MiniFlacon } from './MiniFlacon';

interface ProductPedestalProps {
  product: BoutiqueProduct;
  isInCarryBox: boolean;
  onInspect: (product: BoutiqueProduct) => void;
  isPlayerNearby: boolean;
}

export const ProductPedestal: React.FC<ProductPedestalProps> = ({
  product,
  isInCarryBox,
  onInspect,
  isPlayerNearby,
}) => {
  const [hovered, setHovered] = useState(false);
  const beaconRef = useRef<THREE.Mesh>(null);

  const marbleMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#151515',
        roughness: 0.18,
        metalness: 0.25,
      }),
    []
  );

  const goldMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D6B477',
        metalness: 0.95,
        roughness: 0.2,
      }),
    []
  );

  const velvetMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: product.color,
        roughness: 0.85,
        metalness: 0.1,
      }),
    [product.color]
  );

  const active = hovered || isPlayerNearby;

  useFrame((state) => {
    if (beaconRef.current) {
      const s = active ? 1 + Math.sin(state.clock.elapsedTime * 3.5) * 0.05 : 1;
      beaconRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group
      position={product.pedestalPosition}
      rotation={[0, product.rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* 1. Floor Glowing Interaction Beacon Ring */}
      <Ring
        ref={beaconRef}
        args={[0.85, 0.96, 36]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, 0]}
      >
        <meshBasicMaterial
          color={isInCarryBox ? '#4ade80' : product.accentColor}
          transparent
          opacity={active ? 0.9 : isInCarryBox ? 0.55 : 0.25}
        />
      </Ring>

      {/* 2. Heavy Black Marble & Gold Pedestal Column */}
      <Cylinder args={[0.65, 0.68, 0.08, 36]} position={[0, 0.04, 0]} material={goldMat} />
      <Cylinder args={[0.55, 0.62, 0.76, 36]} position={[0, 0.44, 0]} material={marbleMat} />
      <Cylinder args={[0.6, 0.55, 0.06, 36]} position={[0, 0.84, 0]} material={goldMat} />
      <Cylinder args={[0.62, 0.62, 0.04, 36]} position={[0, 0.88, 0]} material={marbleMat} />
      <Cylinder args={[0.54, 0.54, 0.02, 36]} position={[0, 0.905, 0]} material={velvetMat} />

      {/* 3. The 3D Flacon */}
      <MiniFlacon
        product={product}
        isHovered={active}
        isInCarryBox={isInCarryBox}
        onClick={() => onInspect(product)}
      />

      {/* 4. Pedestal Engraved Gold Nameplate */}
      <group position={[0, 0.55, 0.58]} rotation={[-0.2, 0, 0]}>
        <mesh>
          <planeGeometry args={[0.74, 0.22]} />
          <meshStandardMaterial color="#0e0e0e" roughness={0.3} metalness={0.7} />
        </mesh>
        <Text
          position={[0, 0.03, 0.01]}
          fontSize={0.055}
          color="#F5F0E8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {product.name}
        </Text>
        <Text
          position={[0, -0.05, 0.01]}
          fontSize={0.04}
          color="#D6B477"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          {product.formattedPrice}
        </Text>
      </group>

      {/* 5. Floating Interactive Action Pill */}
      {active && (
        <group position={[0, 1.82, 0]}>
          <mesh>
            <planeGeometry args={[1.3, 0.3]} />
            <meshBasicMaterial color="#0c0c0c" transparent opacity={0.92} />
          </mesh>
          <Text
            position={[0, 0.01, 0.01]}
            fontSize={0.068}
            color={isInCarryBox ? '#4ade80' : '#D6B477'}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.14}
          >
            {isInCarryBox ? 'IN CARRY BOX • VIEW' : 'INSPECT & PICK'}
          </Text>
        </group>
      )}

      {/* 6. Focused Downward Spotlight from Ceiling */}
      <spotLight
        position={[0, 4.5, 0]}
        color={product.accentColor}
        intensity={active ? 3.5 : 1.8}
        angle={0.45}
        penumbra={0.65}
        distance={6}
      />
    </group>
  );
};
