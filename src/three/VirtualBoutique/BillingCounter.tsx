import React, { useState } from 'react';
import * as THREE from 'three';
import { RoundedBox, Cylinder, Text, Ring } from '@react-three/drei';

interface BillingCounterProps {
  position: [number, number, number];
  rotationY: number;
  itemCount: number;
  isPlayerNearby: boolean;
  onOpenBilling: () => void;
  isBillGenerated: boolean;
}

export const BillingCounter: React.FC<BillingCounterProps> = ({
  position,
  rotationY,
  itemCount,
  isPlayerNearby,
  onOpenBilling,
  isBillGenerated,
}) => {
  const [hovered, setHovered] = useState(false);

  const marbleMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#121212',
        roughness: 0.15,
        metalness: 0.35,
      }),
    []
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

  const active = hovered || isPlayerNearby;

  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onOpenBilling();
      }}
    >
      {/* 1. Floor Glowing Interaction Zone */}
      <Ring
        args={[1.4, 1.55, 36]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, 0.8]}
      >
        <meshBasicMaterial
          color="#D6B477"
          transparent
          opacity={active ? 0.9 : 0.3}
        />
      </Ring>

      {/* 2. Main Curved Black Marble Billing Desk */}
      <RoundedBox
        args={[2.6, 1.05, 1.1]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.525, 0]}
        material={marbleMat}
      />

      {/* Champagne Gold Countertop Overhang */}
      <RoundedBox
        args={[2.7, 0.08, 1.18]}
        radius={0.03}
        smoothness={3}
        position={[0, 1.07, 0]}
        material={goldMat}
      />

      {/* Gold Base Plinth */}
      <RoundedBox
        args={[2.64, 0.08, 1.14]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.04, 0]}
        material={goldMat}
      />

      {/* 3. Front Fluted Marble Panel & Concierge Seal */}
      <group position={[0, 0.55, 0.56]}>
        <mesh>
          <planeGeometry args={[1.4, 0.28]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.3} metalness={0.7} />
        </mesh>
        <Text
          position={[0, 0.04, 0.01]}
          fontSize={0.085}
          color="#F5F0E8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.15}
        >
          BILLING SECTOR
        </Text>
        <Text
          position={[0, -0.06, 0.01]}
          fontSize={0.045}
          color="#D6B477"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          CONCIERGE & PACKAGING
        </Text>
      </group>

      {/* 4. Gold POS Payment Terminal / Register */}
      <group position={[-0.7, 1.16, 0.1]} rotation={[0.1, 0.2, 0]}>
        {/* Terminal Base */}
        <RoundedBox args={[0.32, 0.1, 0.38]} radius={0.02} smoothness={2} material={goldMat} />
        {/* Angled Touch Screen */}
        <mesh position={[0, 0.12, -0.05]} rotation={[-0.4, 0, 0]}>
          <boxGeometry args={[0.28, 0.2, 0.03]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.5} />
        </mesh>
      </group>

      {/* 5. Luxury Shopping Bags with Ribbons on Counter */}
      <group position={[0.7, 1.35, 0]}>
        {/* Aurelle Embossed Black Bag */}
        <RoundedBox args={[0.42, 0.48, 0.24]} radius={0.02} smoothness={2}>
          <meshStandardMaterial color="#080808" roughness={0.6} metalness={0.2} />
        </RoundedBox>
        {/* Gold Ribbon Handles */}
        <Cylinder args={[0.08, 0.08, 0.02, 16]} position={[0, 0.28, 0]} material={goldMat} />
        {/* Gold Monogram Badge on bag */}
        <mesh position={[0, 0, 0.125]}>
          <planeGeometry args={[0.14, 0.08]} />
          <meshStandardMaterial color="#D6B477" roughness={0.2} metalness={0.9} />
        </mesh>
      </group>

      {/* 6. Packaged Gift Box on Counter (Appears when Bill is Ready) */}
      {isBillGenerated && (
        <group position={[0, 1.25, 0.15]}>
          <RoundedBox args={[0.38, 0.24, 0.38]} radius={0.02} smoothness={3}>
            <meshStandardMaterial color="#0e0e0e" roughness={0.3} metalness={0.4} />
          </RoundedBox>
          {/* Gold Cross Ribbon */}
          <RoundedBox args={[0.4, 0.02, 0.06]} position={[0, 0.13, 0]} material={goldMat} />
          <RoundedBox args={[0.06, 0.02, 0.4]} position={[0, 0.13, 0]} material={goldMat} />
        </group>
      )}

      {/* 7. Overhead Signage & Interaction Pill */}
      {active && (
        <group position={[0, 2.3, 0]}>
          <mesh>
            <planeGeometry args={[2.0, 0.4]} />
            <meshBasicMaterial color="#0c0c0c" transparent opacity={0.92} />
          </mesh>
          <Text
            position={[0, 0.04, 0.01]}
            fontSize={0.085}
            color="#D6B477"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.12}
          >
            {itemCount > 0
              ? `CHECKOUT & RECEIVE BILL (${itemCount} ITEMS)`
              : 'BILLING DESK • PICK PRODUCTS FIRST'}
          </Text>
        </group>
      )}

      {/* Focused Chandelier / Warm Downlight */}
      <pointLight position={[0, 2.5, 0]} color="#ffe4b5" intensity={2.2} distance={5} />
    </group>
  );
};
