import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { BOUTIQUE_PRODUCTS, BoutiqueProduct } from './boutiqueData';
import { BoutiqueEnvironment } from './BoutiqueEnvironment';
import { ProductPedestal } from './ProductPedestal';
import { BillingCounter } from './BillingCounter';
import { PlayerController, PlayerTransform } from './PlayerController';

interface BoutiqueSceneProps {
  carryBoxProductIds: string[];
  nearbyProductId: string | null;
  isNearBilling: boolean;
  isNearExit: boolean;
  onProximityChange: (state: {
    nearbyProductId: string | null;
    isNearBilling: boolean;
    isNearExit: boolean;
  }) => void;
  onPlayerTransform?: (transform: PlayerTransform) => void;
  onInspectProduct: (product: BoutiqueProduct) => void;
  onOpenBilling: () => void;
  onExitClick: () => void;
  targetStation: [number, number, number] | null;
  onStationReached: () => void;
  isBillGenerated: boolean;
  mobileMoveVector?: { x: number; y: number };
}

export const BoutiqueScene: React.FC<BoutiqueSceneProps> = ({
  carryBoxProductIds,
  nearbyProductId,
  isNearBilling,
  isNearExit,
  onProximityChange,
  onPlayerTransform,
  onInspectProduct,
  onOpenBilling,
  onExitClick,
  targetStation,
  onStationReached,
  isBillGenerated,
  mobileMoveVector,
}) => {
  return (
    <div className="relative w-full h-full bg-brand-black select-none">
      <Canvas
        camera={{ position: [0, 1.65, 4.5], fov: 65, near: 0.1, far: 45 }}
        dpr={[1, 1.8]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          {/* First Person Player & Camera Movement Controller */}
          <PlayerController
            onProximityChange={onProximityChange}
            onPlayerTransform={onPlayerTransform}
            targetStation={targetStation}
            onStationReached={onStationReached}
            mobileMoveVector={mobileMoveVector}
          />

          {/* HDR Reflections from City/Interior */}
          <Environment preset="city" environmentIntensity={0.65} />

          {/* Boutique Architecture, Walls, Floor, Ceiling & Exit */}
          <BoutiqueEnvironment
            onExitClick={onExitClick}
            isPlayerNearExit={isNearExit}
            canExit={isBillGenerated}
          />

          {/* 4 Luxury Perfume Display Pedestals */}
          {BOUTIQUE_PRODUCTS.map((prod) => (
            <ProductPedestal
              key={prod.id}
              product={prod}
              isInCarryBox={carryBoxProductIds.includes(prod.id)}
              onInspect={onInspectProduct}
              isPlayerNearby={nearbyProductId === prod.id}
            />
          ))}

          {/* Billing Counter Desk ("BILL SECTOR") located at [4.5, 0, 0.5] */}
          <BillingCounter
            position={[4.5, 0, 0.5]}
            rotationY={-Math.PI / 2.3}
            itemCount={carryBoxProductIds.length}
            isPlayerNearby={isNearBilling}
            onOpenBilling={onOpenBilling}
            isBillGenerated={isBillGenerated}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
