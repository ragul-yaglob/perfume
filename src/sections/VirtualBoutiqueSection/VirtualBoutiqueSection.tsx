import React, { useEffect, useState } from 'react';
import { BoutiqueScene } from '../../three/VirtualBoutique/BoutiqueScene';
import { VirtualBoutiqueOverlay } from '../../three/VirtualBoutique/VirtualBoutiqueOverlay';
import { BoutiqueProduct, CarryBoxItem } from '../../three/VirtualBoutique/boutiqueData';
import { PlayerTransform } from '../../three/VirtualBoutique/PlayerController';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { Sparkles, Maximize2, Minimize2, Compass, ShoppingBag } from 'lucide-react';

interface VirtualBoutiqueSectionProps {
  isFullScreenMode?: boolean;
  onToggleFullScreen?: () => void;
}

export const VirtualBoutiqueSection: React.FC<VirtualBoutiqueSectionProps> = ({
  isFullScreenMode = false,
  onToggleFullScreen,
}) => {
  const { addToCart } = useCart();

  const [carryBox, setCarryBox] = useState<CarryBoxItem[]>([]);
  const [nearbyProductId, setNearbyProductId] = useState<string | null>(null);
  const [isNearBilling, setIsNearBilling] = useState<boolean>(false);
  const [isNearExit, setIsNearExit] = useState<boolean>(false);
  const [targetStation, setTargetStation] = useState<[number, number, number] | null>(null);
  const [isBillGenerated, setIsBillGenerated] = useState<boolean>(false);
  const [mobileMoveVector, setMobileMoveVector] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [enteredBoutique, setEnteredBoutique] = useState<boolean>(false);
  const [playerTransform, setPlayerTransform] = useState<PlayerTransform>({ x: 0, z: 4.5, yaw: 0 });

  // Controlled modal states so clicking 3D objects directly opens the UI
  const [inspectingProduct, setInspectingProduct] = useState<BoutiqueProduct | null>(null);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState<boolean>(false);
  const [showExitCelebration, setShowExitCelebration] = useState<boolean>(false);

  // Lock page scroll when fullscreen 3D boutique is active
  useEffect(() => {
    if (isFullScreenMode) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isFullScreenMode]);

  // Add flacon to Carry Box and sync with global shopping cart
  const handleAddToCarryBox = (product: BoutiqueProduct) => {
    setCarryBox((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx].quantity += 1;
        return next;
      }
      return [...prev, { product, quantity: 1, addedAt: Date.now() }];
    });

    const fullProduct = PRODUCTS.find((p) => p.id === product.id);
    if (fullProduct) {
      addToCart(fullProduct, 1, '100ml');
    }
  };

  const handleRemoveFromCarryBox = (productId: string) => {
    setCarryBox((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCarryBox = () => {
    setCarryBox([]);
    setIsBillGenerated(false);
  };

  const handleNavigateToStation = (station: [number, number, number]) => {
    setTargetStation(station);
  };

  const handleStationReached = () => {
    setTargetStation(null);
  };

  const handleExitBoutique = () => {
    setShowExitCelebration(false);
    setEnteredBoutique(false);
    if (isFullScreenMode && onToggleFullScreen) {
      onToggleFullScreen();
    }
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="virtual-boutique"
      className={`relative w-full ${
        isFullScreenMode
          ? 'fixed inset-0 z-50 h-screen w-screen bg-brand-black'
          : 'py-20 md:py-28 min-h-[90svh] bg-brand-black border-t border-brand-border/30'
      }`}
    >
      {/* Section Header if embedded */}
      {!isFullScreenMode && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-8">
          <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Virtual Reality Showroom</span>
            <Compass className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.14em] font-light uppercase">
            WALK THE 3D MAISON
          </h2>
          <p className="text-xs md:text-sm font-manrope text-brand-muted tracking-wider max-w-xl mx-auto mt-2 leading-relaxed">
            Enter our 3D flagship salon at 18 Place Vendôme. Navigate the boutique manually, inspect flacons on marble pedestals, add them to your Carry Box, and proceed to the Billing Sector for packaging.
          </p>
        </div>
      )}

      {/* Main 3D Boutique Canvas Container */}
      <div
        className={`relative w-full ${
          isFullScreenMode
            ? 'h-full'
            : 'max-w-7xl mx-auto h-[78vh] min-h-[580px] rounded-sm overflow-hidden border border-brand-border/60 shadow-2xl'
        }`}
      >
        {/* Fullscreen Expand / Minimize Button */}
        {onToggleFullScreen && (
          <button
            onClick={onToggleFullScreen}
            className="absolute top-4 right-4 z-30 luxury-glass p-2.5 rounded-sm border border-white/15 text-brand-warm-white hover:text-brand-gold transition-colors shadow-2xl"
            title={isFullScreenMode ? 'Exit Full Screen' : 'Expand Full Screen 3D Shopping'}
            aria-label="Toggle full screen"
          >
            {isFullScreenMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        )}

        {/* 1. Pre-entry Gate Screen (Double Door Entrance) */}
        {!enteredBoutique ? (
          <div className="absolute inset-0 z-30 bg-brand-black/95 flex flex-col items-center justify-center p-6 text-center select-none">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'url(/images/hero-bg.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="relative z-10 max-w-md w-full luxury-glass p-8 md:p-10 rounded-sm border border-brand-gold/60 shadow-2xl space-y-5">
              <div className="inline-flex items-center space-x-2 text-[10px] font-manrope tracking-[0.3em] text-brand-gold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>18 Place Vendôme &bull; Paris</span>
              </div>
              <h3 className="font-cormorant text-4xl text-brand-warm-white tracking-[0.18em] font-light uppercase">
                ENTER 3D VIRTUAL MAISON
              </h3>
              <p className="text-xs font-manrope text-brand-muted leading-relaxed">
                Step inside the 3D boutique. Walk between fragrance pedestals, pick luxury flacons into your Carry Box, and bring them to the Billing Counter to receive your official invoice and packaged order.
              </p>

              <div className="bg-brand-surface/70 border border-white/10 p-3 rounded-sm text-left text-[11px] font-manrope text-brand-muted space-y-1">
                <div>&bull; <strong className="text-brand-warm-white">WASD / Arrow Keys:</strong> Walk around boutique</div>
                <div>&bull; <strong className="text-brand-warm-white">Mouse Drag / Touch:</strong> Look &amp; 360 view</div>
                <div>&bull; <strong className="text-brand-warm-white">E Key or Click:</strong> Inspect, Bill &amp; Exit</div>
              </div>

              <button
                onClick={() => setEnteredBoutique(true)}
                className="w-full btn-luxury bg-brand-gold text-brand-black py-4 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Step Inside Boutique</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* 2. Interactive 3D Canvas Scene */}
            <BoutiqueScene
              carryBoxProductIds={carryBox.map((item) => item.product.id)}
              nearbyProductId={nearbyProductId}
              isNearBilling={isNearBilling}
              isNearExit={isNearExit}
              onProximityChange={(state) => {
                setNearbyProductId(state.nearbyProductId);
                setIsNearBilling(state.isNearBilling);
                setIsNearExit(state.isNearExit);
              }}
              onPlayerTransform={setPlayerTransform}
              onInspectProduct={(prod) => {
                setNearbyProductId(prod.id);
                setInspectingProduct(prod);
              }}
              onOpenBilling={() => {
                setIsNearBilling(true);
                setIsBillingModalOpen(true);
              }}
              onExitClick={() => {
                setIsNearExit(true);
                setShowExitCelebration(true);
              }}
              targetStation={targetStation}
              onStationReached={handleStationReached}
              isBillGenerated={isBillGenerated}
              mobileMoveVector={mobileMoveVector}
            />

            {/* 3. Luxurious HUD Overlay (Carry Box, Station Pills, Billing Receipt, Minimap) */}
            <VirtualBoutiqueOverlay
              carryBox={carryBox}
              onAddToCarryBox={handleAddToCarryBox}
              onRemoveFromCarryBox={handleRemoveFromCarryBox}
              onClearCarryBox={handleClearCarryBox}
              nearbyProductId={nearbyProductId}
              isNearBilling={isNearBilling}
              isNearExit={isNearExit}
              isBillGenerated={isBillGenerated}
              onBillGenerated={() => setIsBillGenerated(true)}
              playerTransform={playerTransform}
              inspectingProduct={inspectingProduct}
              onSetInspectingProduct={setInspectingProduct}
              isBillingModalOpen={isBillingModalOpen}
              onSetBillingModalOpen={setIsBillingModalOpen}
              showExitCelebration={showExitCelebration}
              onSetShowExitCelebration={setShowExitCelebration}
              onNavigateToStation={handleNavigateToStation}
              onExitBoutique={handleExitBoutique}
              onMobileMove={(vector) => setMobileMoveVector(vector)}
            />
          </>
        )}
      </div>
    </section>
  );
};
