import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Cylinder, Text, Ring } from '@react-three/drei';

interface BoutiqueEnvironmentProps {
  onExitClick: () => void;
  isPlayerNearExit: boolean;
  canExit: boolean;
}

/**
 * Generates a procedural Nero Marquina black marble texture with champagne-gold veins.
 */
function createMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0b0b0c';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone tonal clouds
    for (let i = 0; i < 40; i++) {
      const x = (i * 97) % 512;
      const y = (i * 151) % 512;
      const grad = ctx.createRadialGradient(x, y, 5, x, y, 90);
      grad.addColorStop(0, 'rgba(28, 26, 24, 0.35)');
      grad.addColorStop(1, 'rgba(11, 11, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
    }

    // Gold & ivory marble veins
    const veins = [
      { x1: 0, y1: 80, x2: 512, y2: 240, color: 'rgba(214, 180, 119, 0.22)', w: 1.5 },
      { x1: 120, y1: 0, x2: 380, y2: 512, color: 'rgba(245, 240, 232, 0.10)', w: 1.0 },
      { x1: 512, y1: 120, x2: 40, y2: 460, color: 'rgba(214, 180, 119, 0.16)', w: 1.2 },
      { x1: 0, y1: 350, x2: 460, y2: 480, color: 'rgba(245, 240, 232, 0.08)', w: 0.8 },
    ];
    veins.forEach((v) => {
      ctx.strokeStyle = v.color;
      ctx.lineWidth = v.w;
      ctx.beginPath();
      ctx.moveTo(v.x1, v.y1);
      ctx.bezierCurveTo(
        (v.x1 + v.x2) * 0.35 + 30,
        (v.y1 + v.y2) * 0.35 - 40,
        (v.x1 + v.x2) * 0.65 - 30,
        (v.y1 + v.y2) * 0.65 + 40,
        v.x2,
        v.y2
      );
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 5);
  return tex;
}

export const BoutiqueEnvironment: React.FC<BoutiqueEnvironmentProps> = ({
  onExitClick,
  isPlayerNearExit,
  canExit,
}) => {
  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const exitRingRef = useRef<THREE.Mesh>(null);

  const marbleTexture = useMemo(() => createMarbleTexture(), []);

  // Marble Floor Material
  const floorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: marbleTexture,
        color: '#181818',
        roughness: 0.14,
        metalness: 0.38,
        envMapIntensity: 1.6,
      }),
    [marbleTexture]
  );

  // Dark Architectural Wall Material
  const wallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#131314',
        roughness: 0.82,
        metalness: 0.12,
      }),
    []
  );

  // Champagne Gold Trim Material
  const goldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D6B477',
        metalness: 0.94,
        roughness: 0.22,
      }),
    []
  );

  // Mirrored Wall Inset Material
  const mirrorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1d1d20',
        roughness: 0.05,
        metalness: 0.96,
        envMapIntensity: 2.0,
      }),
    []
  );

  // Glass Doors Material
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        transmission: 0.88,
        transparent: true,
        opacity: 0.42,
        roughness: 0.06,
        ior: 1.5,
      }),
    []
  );

  // Smoothly slide exit doors open when player approaches or after billing
  useFrame((state, delta) => {
    const shouldOpen = isPlayerNearExit || canExit;
    const targetOffset = shouldOpen ? 0.52 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(
        leftDoorRef.current.position.x,
        -0.65 - targetOffset,
        delta * 4
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(
        rightDoorRef.current.position.x,
        0.65 + targetOffset,
        delta * 4
      );
    }
    if (exitRingRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.04;
      exitRingRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group>
      {/* 1. MAIN BOUTIQUE FLOOR (16m x 20m) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow material={floorMat}>
        <planeGeometry args={[16, 20]} />
      </mesh>

      {/* Central Gold Floor Crest Monogram & Velvet Carpet Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 1.5]}>
        <planeGeometry args={[2.2, 7.5]} />
        <meshStandardMaterial color="#120f0c" roughness={0.92} metalness={0.05} />
      </mesh>
      <group position={[0, 0.015, -2]}>
        <Ring args={[2.0, 2.05, 64]} rotation={[-Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#D6B477" transparent opacity={0.65} />
        </Ring>
        <Ring args={[2.2, 2.22, 64]} rotation={[-Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#D6B477" transparent opacity={0.35} />
        </Ring>
        <Text
          position={[0, 0, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.24}
          color="#D6B477"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.2}
        >
          AURELLE
        </Text>
      </group>

      {/* 2. CEILING & COVE LIGHTING (Height 4.8m) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.8, -2]}>
        <planeGeometry args={[16, 20]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.9} />
      </mesh>

      {/* Recessed Ceiling Gold Trim Ribs */}
      {[-4, 0, 4].map((x, i) => (
        <RoundedBox
          key={i}
          args={[0.08, 0.08, 18]}
          radius={0.02}
          smoothness={2}
          position={[x, 4.75, -2]}
          material={goldMat}
        />
      ))}

      {/* 3. WALLS */}
      {/* Back Wall (Behind perfumes) */}
      <mesh position={[0, 2.4, -11]} material={wallMat}>
        <boxGeometry args={[16, 4.8, 0.4]} />
      </mesh>
      {/* Back Wall Mirrored Display Insets with Gold Frames */}
      {[-3.5, 0, 3.5].map((x, i) => (
        <group key={i} position={[x, 2.4, -10.75]}>
          <RoundedBox args={[2.4, 3.2, 0.05]} radius={0.04} smoothness={2} material={goldMat} />
          <mesh position={[0, 0, 0.03]} material={mirrorMat}>
            <planeGeometry args={[2.25, 3.05]} />
          </mesh>
          <pointLight position={[0, 1.2, 0.3]} color="#ffe4b5" intensity={1.2} distance={3.5} />
        </group>
      ))}
      {/* Back Wall Maison Crest */}
      <Text
        position={[0, 4.18, -10.7]}
        fontSize={0.26}
        color="#D6B477"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.25}
      >
        MAISON AURELLE • HAUTE PARFUMERIE
      </Text>

      {/* Left Wall */}
      <mesh position={[-8, 2.4, -2]} rotation={[0, Math.PI / 2, 0]} material={wallMat}>
        <boxGeometry args={[20, 4.8, 0.4]} />
      </mesh>
      {/* Left Wall Display Shelves */}
      {[-6, -2, 2].map((z, i) => (
        <group key={i} position={[-7.75, 2.2, z]} rotation={[0, Math.PI / 2, 0]}>
          <RoundedBox args={[2.5, 2.8, 0.08]} radius={0.04} smoothness={2} material={goldMat} />
          <mesh position={[0, 0, 0.05]} material={mirrorMat}>
            <planeGeometry args={[2.35, 2.65]} />
          </mesh>
          <RoundedBox args={[2.2, 0.06, 0.35]} radius={0.02} smoothness={2} position={[0, -0.6, 0.2]} material={goldMat} />
          {/* Decorative Archive Flacons on Side Shelves */}
          {[-0.6, 0, 0.6].map((fx, fi) => (
            <mesh key={fi} position={[fx, -0.4, 0.2]}>
              <boxGeometry args={[0.18, 0.32, 0.14]} />
              <meshStandardMaterial color="#D6B477" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Right Wall */}
      <mesh position={[8, 2.4, -2]} rotation={[0, -Math.PI / 2, 0]} material={wallMat}>
        <boxGeometry args={[20, 4.8, 0.4]} />
      </mesh>
      {/* Right Wall Sconces & Shelves */}
      {[-6, -2, 2].map((z, i) => (
        <group key={i} position={[7.75, 2.2, z]} rotation={[0, -Math.PI / 2, 0]}>
          <RoundedBox args={[2.5, 2.8, 0.08]} radius={0.04} smoothness={2} material={goldMat} />
          <mesh position={[0, 0, 0.05]} material={mirrorMat}>
            <planeGeometry args={[2.35, 2.65]} />
          </mesh>
          <RoundedBox args={[2.2, 0.06, 0.35]} radius={0.02} smoothness={2} position={[0, -0.6, 0.2]} material={goldMat} />
          {[-0.6, 0, 0.6].map((fx, fi) => (
            <mesh key={fi} position={[fx, -0.4, 0.2]}>
              <boxGeometry args={[0.18, 0.32, 0.14]} />
              <meshStandardMaterial color="#D6B477" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Front Entrance / Exit Wall (at z = +7) */}
      <group position={[0, 2.4, 7]}>
        {/* Left Side Wall of Front */}
        <mesh position={[-4.5, 0, 0]} material={wallMat}>
          <boxGeometry args={[7, 4.8, 0.4]} />
        </mesh>
        {/* Right Side Wall of Front */}
        <mesh position={[4.5, 0, 0]} material={wallMat}>
          <boxGeometry args={[7, 4.8, 0.4]} />
        </mesh>
        {/* Lintel above doorway */}
        <mesh position={[0, 1.8, 0]} material={wallMat}>
          <boxGeometry args={[2.8, 1.2, 0.4]} />
        </mesh>

        {/* Grand Gold Archway Frame */}
        <RoundedBox args={[2.9, 0.12, 0.46]} radius={0.04} smoothness={2} position={[0, 1.25, 0]} material={goldMat} />
        <RoundedBox args={[0.12, 3.6, 0.46]} radius={0.04} smoothness={2} position={[-1.4, -0.55, 0]} material={goldMat} />
        <RoundedBox args={[0.12, 3.6, 0.46]} radius={0.04} smoothness={2} position={[1.4, -0.55, 0]} material={goldMat} />

        {/* Interior Signboard above Exit */}
        <group position={[0, 1.75, -0.25]}>
          <mesh>
            <planeGeometry args={[2.4, 0.45]} />
            <meshStandardMaterial color="#0a0a0a" roughness={0.3} metalness={0.8} />
          </mesh>
          <Text
            position={[0, 0.06, 0.01]}
            fontSize={0.13}
            color="#F5F0E8"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.2}
          >
            AURELLE
          </Text>
          <Text
            position={[0, -0.09, 0.01]}
            fontSize={0.05}
            color="#D6B477"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.12}
          >
            18 PLACE VENDÔME • PARIS
          </Text>
        </group>

        {/* Animated Glass Double Doors */}
        <group
          position={[0, -0.7, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onExitClick();
          }}
        >
          {/* Left Door */}
          <mesh ref={leftDoorRef} position={[-0.65, 0, 0]} material={glassMat}>
            <boxGeometry args={[1.25, 2.8, 0.06]} />
          </mesh>
          {/* Right Door */}
          <mesh ref={rightDoorRef} position={[0.65, 0, 0]} material={glassMat}>
            <boxGeometry args={[1.25, 2.8, 0.06]} />
          </mesh>

          {/* Interactive Exit Beacon Ring on Floor */}
          <Ring
            ref={exitRingRef}
            args={[1.1, 1.3, 32]}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -1.68, -0.9]}
          >
            <meshBasicMaterial
              color={canExit ? '#4ade80' : '#D6B477'}
              transparent
              opacity={isPlayerNearExit ? 0.9 : 0.35}
            />
          </Ring>

          {/* Exit Action Pill */}
          {isPlayerNearExit && (
            <group position={[0, 1.5, -0.2]}>
              <mesh>
                <planeGeometry args={[2.1, 0.38]} />
                <meshBasicMaterial color="#0c0c0c" transparent opacity={0.92} />
              </mesh>
              <Text
                position={[0, 0.01, 0.01]}
                fontSize={0.085}
                color={canExit ? '#4ade80' : '#D6B477'}
                anchorX="center"
                anchorY="middle"
                letterSpacing={0.12}
              >
                {canExit ? 'EXIT BOUTIQUE • STEP OUTSIDE' : 'EXIT DOORS • BILL FIRST OR LEAVE'}
              </Text>
            </group>
          )}
        </group>
      </group>

      {/* 4. CHANDELIERS & CEILING AMBIENCE */}
      <group position={[0, 3.8, -2]}>
        <Ring args={[0.6, 0.65, 32]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#D6B477" metalness={0.9} roughness={0.2} />
        </Ring>
        <Ring args={[1.1, 1.15, 48]} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.25, 0]}>
          <meshStandardMaterial color="#D6B477" metalness={0.9} roughness={0.2} />
        </Ring>
        <Cylinder args={[0.02, 0.02, 1.0, 12]} position={[0, 0.5, 0]} material={goldMat} />
        <pointLight color="#ffe8c7" intensity={3.2} distance={11} />
      </group>

      {/* Warm Ambient Store Fill Lights */}
      <ambientLight intensity={0.6} color="#fff6e8" />
    </group>
  );
};
