import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BOUTIQUE_PRODUCTS } from './boutiqueData';

export interface PlayerTransform {
  x: number;
  z: number;
  yaw: number;
}

interface PlayerControllerProps {
  onProximityChange: (state: {
    nearbyProductId: string | null;
    isNearBilling: boolean;
    isNearExit: boolean;
  }) => void;
  onPlayerTransform?: (transform: PlayerTransform) => void;
  targetStation: [number, number, number] | null;
  onStationReached: () => void;
  mobileMoveVector?: { x: number; y: number };
}

// Pre-allocated static station positions to avoid per-frame Vector3 allocations
const PEDESTAL_POSITIONS = BOUTIQUE_PRODUCTS.map((p) => ({
  id: p.id,
  vec: new THREE.Vector3(p.pedestalPosition[0], 0, p.pedestalPosition[2]),
}));
const BILLING_POS = new THREE.Vector3(4.5, 0, 0.5);
const EXIT_POS = new THREE.Vector3(0, 0, 5.8);

export const PlayerController: React.FC<PlayerControllerProps> = ({
  onProximityChange,
  onPlayerTransform,
  targetStation,
  onStationReached,
  mobileMoveVector,
}) => {
  const { camera, gl } = useThree();

  const keys = useRef<Record<string, boolean>>({});
  const position = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.65, 4.5));
  const flatPos = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 4.5));
  const yaw = useRef<number>(0);
  const pitch = useRef<number>(0);
  const walkPhase = useRef<number>(0);
  const isDragging = useRef<boolean>(false);
  const lastMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const moveSpeed = 4.2; // meters per second
  const lerpingToStation = useRef<boolean>(false);
  const stationTarget = useRef<THREE.Vector3>(new THREE.Vector3());

  // Track last reported proximity & transform to avoid unnecessary React state updates
  const lastProximity = useRef<{
    nearbyProductId: string | null;
    isNearBilling: boolean;
    isNearExit: boolean;
  }>({
    nearbyProductId: null,
    isNearBilling: false,
    isNearExit: false,
  });
  const lastTransform = useRef<PlayerTransform>({ x: 0, z: 4.5, yaw: 0 });

  // Setup initial camera position
  useEffect(() => {
    camera.position.copy(position.current);
    camera.rotation.order = 'YXZ';
  }, [camera]);

  // Handle station gliding
  useEffect(() => {
    if (targetStation) {
      stationTarget.current.set(targetStation[0], targetStation[1], targetStation[2]);
      lerpingToStation.current = true;
    }
  }, [targetStation]);

  // Keyboard Event Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore movement keys if user is typing in an input (e.g., billing patron name)
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      keys.current[e.code] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Mouse / Touch Look Event Listeners on the Canvas element
  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      lastMousePos.current = { x: e.clientX, y: e.clientY };

      yaw.current -= dx * 0.0035;
      pitch.current = Math.max(-0.55, Math.min(0.55, pitch.current - dy * 0.0035));
    };

    const onPointerUp = () => {
      isDragging.current = false;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl]);

  // Game Loop Frame Update
  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.1);

    // 1. Station Camera Interpolation Gliding
    if (lerpingToStation.current) {
      position.current.lerp(stationTarget.current, safeDelta * 3.8);
      camera.position.copy(position.current);

      if (position.current.distanceTo(stationTarget.current) < 0.08) {
        lerpingToStation.current = false;
        onStationReached();
      }
    } else {
      // 2. Manual Keyboard / Mobile Movement
      const forward =
        (keys.current['KeyW'] || keys.current['ArrowUp'] ? 1 : 0) -
        (keys.current['KeyS'] || keys.current['ArrowDown'] ? 1 : 0) +
        (mobileMoveVector ? mobileMoveVector.y : 0);

      const right =
        (keys.current['KeyD'] || keys.current['ArrowRight'] ? 1 : 0) -
        (keys.current['KeyA'] || keys.current['ArrowLeft'] ? 1 : 0) +
        (mobileMoveVector ? mobileMoveVector.x : 0);

      if (forward !== 0 || right !== 0) {
        const sin = Math.sin(yaw.current);
        const cos = Math.cos(yaw.current);

        const moveX = (right * cos - forward * sin) * moveSpeed * safeDelta;
        const moveZ = (right * sin + forward * cos) * moveSpeed * safeDelta;

        position.current.x += moveX;
        position.current.z += moveZ;

        // Solid pedestal collision push-out (radius 0.88m)
        for (const p of PEDESTAL_POSITIONS) {
          const dx = position.current.x - p.vec.x;
          const dz = position.current.z - p.vec.z;
          const distSq = dx * dx + dz * dz;
          const minDist = 0.88;
          if (distSq < minDist * minDist && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            position.current.x = p.vec.x + (dx / dist) * minDist;
            position.current.z = p.vec.z + (dz / dist) * minDist;
          }
        }

        // Wall collision bounds
        position.current.x = Math.max(-6.8, Math.min(6.8, position.current.x));
        position.current.z = Math.max(-9.5, Math.min(5.5, position.current.z));

        // Natural subtle walking head-bob
        walkPhase.current += safeDelta * 9.5;
        position.current.y = 1.65 + Math.sin(walkPhase.current) * 0.024;
      } else {
        position.current.y = THREE.MathUtils.lerp(position.current.y, 1.65, safeDelta * 8);
      }

      camera.position.copy(position.current);
    }

    // Apply rotation
    camera.rotation.y = yaw.current;
    camera.rotation.x = pitch.current;

    // 3. Proximity Detection (using flat XZ coordinates)
    flatPos.current.set(position.current.x, 0, position.current.z);

    let nearbyProd: string | null = null;
    for (const p of PEDESTAL_POSITIONS) {
      if (flatPos.current.distanceTo(p.vec) < 2.4) {
        nearbyProd = p.id;
        break;
      }
    }

    const isNearBilling = flatPos.current.distanceTo(BILLING_POS) < 2.6;
    const isNearExit = flatPos.current.distanceTo(EXIT_POS) < 2.5;

    if (
      lastProximity.current.nearbyProductId !== nearbyProd ||
      lastProximity.current.isNearBilling !== isNearBilling ||
      lastProximity.current.isNearExit !== isNearExit
    ) {
      lastProximity.current = { nearbyProductId: nearbyProd, isNearBilling, isNearExit };
      onProximityChange({
        nearbyProductId: nearbyProd,
        isNearBilling,
        isNearExit,
      });
    }

    // 4. Throttled Player Transform Update for Minimap
    if (onPlayerTransform) {
      const dx = Math.abs(position.current.x - lastTransform.current.x);
      const dz = Math.abs(position.current.z - lastTransform.current.z);
      const dyaw = Math.abs(yaw.current - lastTransform.current.yaw);
      if (dx > 0.08 || dz > 0.08 || dyaw > 0.06) {
        lastTransform.current = {
          x: position.current.x,
          z: position.current.z,
          yaw: yaw.current,
        };
        onPlayerTransform(lastTransform.current);
      }
    }
  });

  return null;
};
