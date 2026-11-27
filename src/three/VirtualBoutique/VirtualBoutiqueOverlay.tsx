import React, { useEffect, useState } from 'react';
import {
  ShoppingBag,
  X,
  Sparkles,
  CheckCircle2,
  Receipt,
  LogOut,
  Compass,
  ArrowRight,
  ShieldCheck,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BoutiqueProduct, BOUTIQUE_PRODUCTS, CarryBoxItem } from './boutiqueData';
import { PlayerTransform } from './PlayerController';
import { formatPriceINR } from '../../utils/media';
import confetti from 'canvas-confetti';

interface VirtualBoutiqueOverlayProps {
  carryBox: CarryBoxItem[];
  onAddToCarryBox: (product: BoutiqueProduct) => void;
  onRemoveFromCarryBox: (productId: string) => void;
  onClearCarryBox: () => void;
  nearbyProductId: string | null;
  isNearBilling: boolean;
  isNearExit: boolean;
  isBillGenerated: boolean;
  onBillGenerated: () => void;
  playerTransform: PlayerTransform;
  inspectingProduct: BoutiqueProduct | null;
  onSetInspectingProduct: (product: BoutiqueProduct | null) => void;
  isBillingModalOpen: boolean;
  onSetBillingModalOpen: (open: boolean) => void;
  showExitCelebration: boolean;
  onSetShowExitCelebration: (open: boolean) => void;
  onNavigateToStation: (station: [number, number, number]) => void;
  onExitBoutique: () => void;
  onMobileMove: (vector: { x: number; y: number }) => void;
}

export const VirtualBoutiqueOverlay: React.FC<VirtualBoutiqueOverlayProps> = ({
  carryBox,
  onAddToCarryBox,
  onRemoveFromCarryBox,
  nearbyProductId,
  isNearBilling,
  isNearExit,
  isBillGenerated,
  onBillGenerated,
  playerTransform,
  inspectingProduct,
  onSetInspectingProduct,
  isBillingModalOpen,
  onSetBillingModalOpen,
  showExitCelebration,
  onSetShowExitCelebration,
  onNavigateToStation,
  onExitBoutique,
  onMobileMove,
}) => {
  const [isCarryBoxOpen, setIsCarryBoxOpen] = useState(false);
  const [patronName, setPatronName] = useState('Valued Patron');

  const nearbyProduct = BOUTIQUE_PRODUCTS.find((p) => p.id === nearbyProductId);
  const totalItems = carryBox.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = carryBox.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + tax;

  // Keyboard shortcut: Press 'E' to interact with nearby station
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'KeyE') {
        if (nearbyProduct) {
          onSetInspectingProduct(nearbyProduct);
        } else if (isNearBilling) {
          onSetBillingModalOpen(true);
        } else if (isNearExit) {
          handleConfirmExit();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleGenerateBill = (e: React.FormEvent) => {
    e.preventDefault();
    onBillGenerated();
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#D6B477', '#E8CF9E', '#A66A27', '#ffffff'],
    });
  };

  const handleWalkToExit = () => {
    onSetBillingModalOpen(false);
    onNavigateToStation([0, 1.65, 4.8]);
  };

  const handleConfirmExit = () => {
    onSetShowExitCelebration(true);
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#D6B477', '#E8CF9E', '#ffffff'],
    });
  };

  // Map 3D coordinates (X: -8..8, Z: -11..7) to 2D minimap percentages
  const mapX = (x: number) => ((x + 8) / 16) * 100;
  const mapY = (z: number) => ((z + 11) / 18) * 100;

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6 select-none">
      {/* ============================================================== */}
      {/* 1. TOP HEADER HUD */}
      {/* ============================================================== */}
      <div className="w-full flex items-start justify-between gap-4 pointer-events-auto">
        {/* Boutique Identity & Current Objective */}
        <div className="luxury-glass p-3 md:p-4 rounded-sm border border-brand-border/60 max-w-md shadow-2xl">
          <div className="flex items-center space-x-2 text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AURELLE VIRTUAL ATELIER • 18 PLACE VENDÔME</span>
          </div>
          <h3 className="font-cormorant text-lg md:text-xl text-brand-warm-white font-light tracking-wide uppercase mt-0.5">
            Interactive 3D Flagship Showroom
          </h3>

          {/* Dynamic Mission / Step tracker */}
          <div className="mt-2 text-[11px] font-manrope text-brand-muted flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
            <span>
              {isBillGenerated
                ? 'Step 3: Bill Paid & Packaged • Walk to Exit Doors'
                : totalItems > 0
                ? `Step 2: ${totalItems} Flacon(s) in Box • Walk to Billing Sector`
                : 'Step 1: Walk to pedestals & pick flacons for your Carry Box'}
            </span>
          </div>
        </div>

        {/* Right HUD: Carry Box, Exit Button & Live Minimap */}
        <div className="flex flex-col items-end space-y-2.5 pr-10">
          <div className="flex items-center space-x-3">
            {/* Carry Box Button */}
            <button
              onClick={() => setIsCarryBoxOpen(!isCarryBoxOpen)}
              className="luxury-glass px-4 py-2.5 rounded-sm border border-brand-border/80 text-brand-warm-white hover:text-brand-gold flex items-center space-x-2.5 transition-all shadow-xl group hover:border-brand-gold"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-brand-gold" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-brand-gold text-brand-black text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <div className="text-left hidden sm:block">
                <span className="block text-[9px] font-manrope uppercase tracking-wider text-brand-muted">
                  Carry Box
                </span>
                <span className="block text-xs font-manrope font-semibold text-brand-gold">
                  {totalItems === 0 ? 'Empty Box' : `${totalItems} Flacon(s)`}
                </span>
              </div>
            </button>

            {/* Quick Exit to Campaign View */}
            <button
              onClick={onExitBoutique}
              className="luxury-glass p-2.5 rounded-sm border border-white/10 hover:border-red-400/50 text-brand-muted hover:text-red-400 transition-colors"
              title="Return to Online Campaign"
              aria-label="Exit 3D shop"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Live 2D Boutique Floorplan Minimap (Desktop/Tablet) */}
          <div
            className="hidden sm:block luxury-glass p-2 rounded-sm border border-white/10 shadow-2xl w-32 h-36 relative overflow-hidden"
            title="Live Boutique Floorplan"
          >
            <div className="text-[8px] font-manrope tracking-[0.2em] text-brand-gold uppercase text-center mb-1">
              Floorplan
            </div>
            <div className="relative w-full h-28 border border-white/10 bg-brand-black/60 rounded-sm">
              {/* 4 Perfume Pedestals */}
              {BOUTIQUE_PRODUCTS.map((p) => {
                const inBox = carryBox.some((c) => c.product.id === p.id);
                return (
                  <div
                    key={p.id}
                    className={`absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 ${
                      inBox ? 'bg-green-400' : 'bg-brand-gold'
                    }`}
                    style={{
                      left: `${mapX(p.pedestalPosition[0])}%`,
                      top: `${mapY(p.pedestalPosition[2])}%`,
                    }}
                    title={p.name}
                  />
                );
              })}

              {/* Billing Sector Marker */}
              <div
                className="absolute w-3 h-2 bg-amber-400/90 border border-white/40 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${mapX(4.5)}%`, top: `${mapY(0.5)}%` }}
                title="Billing Sector"
              />

              {/* Exit Doors Marker */}
              <div
                className={`absolute w-4 h-1 -translate-x-1/2 -translate-y-1/2 ${
                  isBillGenerated ? 'bg-green-400' : 'bg-white/60'
                }`}
                style={{ left: `${mapX(0)}%`, top: `${mapY(6.5)}%` }}
                title="Exit Doors"
              />

              {/* Player Position & Facing Arrow */}
              <div
                className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
                style={{
                  left: `${mapX(playerTransform.x)}%`,
                  top: `${mapY(playerTransform.z)}%`,
                  transform: `translate(-50%, -50%) rotate(${-playerTransform.yaw}rad)`,
                }}
              >
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-white mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. STATION FAST-TRAVEL BAR (TOP CENTER) */}
      {/* ============================================================== */}
      <div className="w-full flex justify-center pointer-events-auto mt-1">
        <div className="luxury-glass px-3 py-1.5 rounded-full border border-white/10 flex items-center flex-wrap justify-center gap-1.5 text-[10px] font-manrope tracking-wider uppercase text-brand-muted shadow-2xl">
          <span className="text-brand-gold mr-1 hidden md:inline">Stations:</span>
          <button
            onClick={() => onNavigateToStation([0, 1.65, 4.5])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Entrance
          </button>
          <button
            onClick={() => onNavigateToStation([-3.2, 1.65, -1.5])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Noir
          </button>
          <button
            onClick={() => onNavigateToStation([-1.2, 1.65, -3.8])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Amber
          </button>
          <button
            onClick={() => onNavigateToStation([1.2, 1.65, -3.8])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Bloom
          </button>
          <button
            onClick={() => onNavigateToStation([3.2, 1.65, -1.5])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Ocean
          </button>
          <button
            onClick={() => onNavigateToStation([3.6, 1.65, 1.0])}
            className="px-2.5 py-1 rounded-full bg-brand-gold/10 text-brand-gold hover:bg-brand-gold/25 font-semibold transition-colors"
          >
            Billing Sector
          </button>
          <button
            onClick={() => onNavigateToStation([0, 1.65, 4.8])}
            className="px-2.5 py-1 rounded-full hover:bg-brand-gold/15 hover:text-brand-gold transition-colors"
          >
            Exit Doors
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. PROXIMITY ACTION BAR (BOTTOM CENTER) */}
      {/* ============================================================== */}
      <div className="w-full flex justify-center pointer-events-auto mb-2 md:mb-4">
        {nearbyProduct && (
          <div className="luxury-glass p-4 rounded-sm border border-brand-gold/70 shadow-2xl max-w-lg w-full flex items-center justify-between gap-4 animate-fade-in">
            <div>
              <span className="text-[10px] font-manrope tracking-[0.2em] text-brand-gold uppercase block">
                {nearbyProduct.category}
              </span>
              <h4 className="font-cormorant text-2xl text-brand-warm-white font-light">
                {nearbyProduct.name}
              </h4>
              <p className="text-xs font-manrope text-brand-gold font-medium">
                {nearbyProduct.formattedPrice}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onSetInspectingProduct(nearbyProduct)}
                className="px-3.5 py-2 text-xs font-manrope tracking-wider uppercase border border-white/20 hover:border-brand-gold text-brand-warm-white transition-colors"
              >
                Inspect [E]
              </button>
              <button
                onClick={() => onAddToCarryBox(nearbyProduct)}
                className="btn-luxury bg-brand-gold text-brand-black px-4 py-2 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-colors flex items-center space-x-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Put in Box</span>
              </button>
            </div>
          </div>
        )}

        {isNearBilling && !nearbyProduct && (
          <div className="luxury-glass p-4 rounded-sm border border-brand-gold/80 shadow-2xl max-w-md w-full flex items-center justify-between gap-4 animate-fade-in">
            <div>
              <span className="text-[10px] font-manrope tracking-[0.2em] text-brand-gold uppercase block">
                Concierge Cashier
              </span>
              <h4 className="font-cormorant text-2xl text-brand-warm-white font-light">
                BILLING SECTOR
              </h4>
              <p className="text-xs font-manrope text-brand-muted">
                {totalItems > 0 ? `${totalItems} Flacon(s) ready for invoice` : 'Pick flacons first'}
              </p>
            </div>
            <button
              onClick={() => onSetBillingModalOpen(true)}
              className="btn-luxury bg-brand-gold text-brand-black px-5 py-2.5 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-all flex items-center space-x-1.5"
            >
              <Receipt className="w-4 h-4" />
              <span>Checkout [E]</span>
            </button>
          </div>
        )}

        {isNearExit && !nearbyProduct && !isNearBilling && (
          <div className="luxury-glass p-4 rounded-sm border border-white/20 shadow-2xl max-w-md w-full flex items-center justify-between gap-4 animate-fade-in">
            <div>
              <span className="text-[10px] font-manrope tracking-[0.2em] text-brand-gold uppercase block">
                18 Place Vendôme
              </span>
              <h4 className="font-cormorant text-2xl text-brand-warm-white font-light">
                MAIN EXIT DOORS
              </h4>
              <p className="text-xs font-manrope text-brand-muted">
                {isBillGenerated
                  ? 'Bespoke order packaged. Step outside to finish shopping.'
                  : 'Exit boutique back to online campaign.'}
              </p>
            </div>
            <button
              onClick={handleConfirmExit}
              className="btn-luxury border border-brand-gold/80 text-brand-gold hover:bg-brand-gold hover:text-brand-black px-4 py-2.5 text-xs font-manrope tracking-wider uppercase transition-all flex items-center space-x-1.5"
            >
              <span>Step Outside [E]</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {!nearbyProduct && !isNearBilling && !isNearExit && (
          <div className="bg-brand-black/75 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 text-xs font-manrope text-brand-muted tracking-widest uppercase flex items-center space-x-3">
            <span className="hidden md:inline">WASD / Arrow Keys: Walk</span>
            <span className="hidden md:inline">&bull;</span>
            <span>Drag / Swipe: Look Around</span>
            <span className="hidden md:inline">&bull;</span>
            <span>Click any display to inspect</span>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 4. MOBILE ON-SCREEN JOYSTICK / D-PAD (TOUCH CONTROLS) */}
      {/* ============================================================== */}
      <div className="md:hidden fixed bottom-6 left-6 pointer-events-auto z-30">
        <div className="w-28 h-28 rounded-full bg-brand-black/70 backdrop-blur-md border border-white/20 relative flex items-center justify-center p-2 shadow-2xl">
          <button
            onPointerDown={() => onMobileMove({ x: 0, y: 1 })}
            onPointerUp={() => onMobileMove({ x: 0, y: 0 })}
            onPointerLeave={() => onMobileMove({ x: 0, y: 0 })}
            className="absolute top-1 text-brand-gold p-1"
            aria-label="Walk forward"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <button
            onPointerDown={() => onMobileMove({ x: 0, y: -1 })}
            onPointerUp={() => onMobileMove({ x: 0, y: 0 })}
            onPointerLeave={() => onMobileMove({ x: 0, y: 0 })}
            className="absolute bottom-1 text-brand-gold p-1"
            aria-label="Walk backward"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
          <button
            onPointerDown={() => onMobileMove({ x: -1, y: 0 })}
            onPointerUp={() => onMobileMove({ x: 0, y: 0 })}
            onPointerLeave={() => onMobileMove({ x: 0, y: 0 })}
            className="absolute left-1 text-brand-gold p-1"
            aria-label="Strafe left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onPointerDown={() => onMobileMove({ x: 1, y: 0 })}
            onPointerUp={() => onMobileMove({ x: 0, y: 0 })}
            onPointerLeave={() => onMobileMove({ x: 0, y: 0 })}
            className="absolute right-1 text-brand-gold p-1"
            aria-label="Strafe right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="w-6 h-6 rounded-full bg-brand-gold/30 flex items-center justify-center pointer-events-none">
            <Compass className="w-3.5 h-3.5 text-brand-gold" />
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 5. CARRY BOX DRAWER */}
      {/* ============================================================== */}
      {isCarryBoxOpen && (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-auto">
          <div
            className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm"
            onClick={() => setIsCarryBoxOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-brand-black border-l border-brand-border h-full flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-brand-gold" />
                <h3 className="font-cormorant text-2xl text-brand-warm-white uppercase">
                  Your Carry Box
                </h3>
              </div>
              <button
                onClick={() => setIsCarryBoxOpen(false)}
                className="text-brand-muted hover:text-brand-warm-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {carryBox.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                <ShoppingBag className="w-10 h-10 text-brand-muted/40 stroke-[1]" />
                <h4 className="font-cormorant text-2xl text-brand-warm-white">
                  Carry Box Is Empty
                </h4>
                <p className="text-xs font-manrope text-brand-muted max-w-xs leading-relaxed">
                  Walk through the boutique to any perfume pedestal and click &quot;Put in Box&quot;. Then walk to the Billing Sector!
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-4">
                  {carryBox.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between p-3.5 luxury-glass rounded-sm border border-white/10"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-sm border border-white/20 flex items-center justify-center font-cormorant text-sm font-semibold"
                          style={{ color: item.product.accentColor }}
                        >
                          FLACON
                        </div>
                        <div>
                          <h4 className="font-cormorant text-lg text-brand-warm-white font-light">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] font-manrope text-brand-muted">
                            Qty: {item.quantity} &bull; {item.product.formattedPrice}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveFromCarryBox(item.product.id)}
                        className="text-brand-muted hover:text-red-400 p-1 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex justify-between text-xs font-manrope text-brand-muted">
                    <span>Subtotal</span>
                    <span className="text-brand-warm-white">{formatPriceINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-manrope font-semibold text-brand-warm-white">
                    <span>Carry Box Total</span>
                    <span className="text-brand-gold">{formatPriceINR(subtotal)}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCarryBoxOpen(false);
                      onSetBillingModalOpen(true);
                    }}
                    className="w-full btn-luxury bg-brand-gold text-brand-black py-3 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
                  >
                    <Receipt className="w-4 h-4" />
                    <span>Proceed to Billing Sector</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. PRODUCT INSPECTION MODAL */}
      {/* ============================================================== */}
      {inspectingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/90 backdrop-blur-md pointer-events-auto">
          <div className="relative max-w-lg w-full luxury-glass p-6 md:p-8 rounded-sm border border-brand-gold/60 shadow-2xl">
            <button
              onClick={() => onSetInspectingProduct(null)}
              className="absolute top-4 right-4 text-brand-muted hover:text-brand-warm-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
              Atelier Showcase &bull; {inspectingProduct.category}
            </span>
            <h3 className="font-cormorant text-3xl text-brand-warm-white font-light mb-2">
              {inspectingProduct.name}
            </h3>
            <p className="text-xl font-manrope font-semibold text-brand-gold mb-4">
              {inspectingProduct.formattedPrice}
            </p>

            <p className="text-xs font-manrope text-brand-muted leading-relaxed mb-6">
              {inspectingProduct.shortDescription}
            </p>

            {/* Note Pyramids */}
            <div className="bg-brand-surface/60 border border-white/5 p-4 rounded-sm mb-6 space-y-2 text-xs font-manrope">
              <div>
                <span className="text-brand-gold font-semibold uppercase text-[10px] tracking-wider block">
                  Top Notes:
                </span>
                <span className="text-brand-warm-white/90">
                  {inspectingProduct.notes.top.join(' • ')}
                </span>
              </div>
              <div>
                <span className="text-brand-gold font-semibold uppercase text-[10px] tracking-wider block">
                  Heart Notes:
                </span>
                <span className="text-brand-warm-white/90">
                  {inspectingProduct.notes.heart.join(' • ')}
                </span>
              </div>
              <div>
                <span className="text-brand-gold font-semibold uppercase text-[10px] tracking-wider block">
                  Base Notes:
                </span>
                <span className="text-brand-warm-white/90">
                  {inspectingProduct.notes.base.join(' • ')}
                </span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  onAddToCarryBox(inspectingProduct);
                  onSetInspectingProduct(null);
                }}
                className="flex-1 btn-luxury bg-brand-gold text-brand-black py-3 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Put into Carry Box</span>
              </button>
              <button
                onClick={() => onSetInspectingProduct(null)}
                className="px-4 py-3 text-xs font-manrope tracking-wider uppercase border border-white/20 text-brand-muted hover:text-brand-warm-white transition-colors"
              >
                Keep Browsing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 7. BILLING SECTOR & INVOICE RECEIPT MODAL */}
      {/* ============================================================== */}
      {isBillingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/90 backdrop-blur-md pointer-events-auto">
          <div className="relative max-w-lg w-full luxury-glass p-6 md:p-8 rounded-sm border border-brand-border shadow-2xl">
            <button
              onClick={() => onSetBillingModalOpen(false)}
              className="absolute top-4 right-4 text-brand-muted hover:text-brand-warm-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {isBillGenerated ? (
              <div className="text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-cormorant text-3xl text-brand-warm-white tracking-wide">
                  BILL GENERATED &amp; PACKAGED
                </h3>
                <p className="text-xs font-manrope text-brand-gold tracking-[0.2em] uppercase">
                  Invoice #AUR-INV-84920 &bull; Paid (Simulation)
                </p>

                {/* Printed Bill Docket */}
                <div className="bg-brand-surface border border-white/10 p-5 rounded-sm text-left text-xs font-manrope space-y-2">
                  <div className="flex justify-between text-brand-muted pb-2 border-b border-white/10">
                    <span>Patron: {patronName}</span>
                    <span>18 Place Vendôme, Paris</span>
                  </div>
                  {carryBox.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-brand-warm-white">
                      <span>
                        {item.product.name} (x{item.quantity})
                      </span>
                      <span>{formatPriceINR(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-brand-muted pt-2 border-t border-white/10">
                    <span>GST (18%):</span>
                    <span>{formatPriceINR(tax)}</span>
                  </div>
                  <div className="flex justify-between text-brand-muted">
                    <span>Bespoke Black-Box Packaging:</span>
                    <span className="text-brand-gold uppercase">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-brand-gold font-bold text-sm pt-2 border-t border-white/10">
                    <span>Total Paid:</span>
                    <span>{formatPriceINR(grandTotal)}</span>
                  </div>
                </div>

                <p className="text-xs font-manrope text-brand-muted leading-relaxed max-w-sm mx-auto">
                  Your luxury flacons have been hand-tied with champagne ribbons. Walk over to the glowing green exit doors to step outside!
                </p>

                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={handleWalkToExit}
                    className="flex-1 btn-luxury bg-brand-gold text-brand-black py-3 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Exit Doors</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : carryBox.length === 0 ? (
              <div className="text-center py-6 space-y-4">
                <ShoppingBag className="w-12 h-12 text-brand-gold/50 mx-auto" />
                <h3 className="font-cormorant text-2xl text-brand-warm-white">
                  No Products to Bill
                </h3>
                <p className="text-xs font-manrope text-brand-muted max-w-xs mx-auto leading-relaxed">
                  Your carry box is currently empty. Please walk up to the displays in the boutique to pick at least one fragrance first!
                </p>
                <button
                  onClick={() => onSetBillingModalOpen(false)}
                  className="px-6 py-2.5 border border-brand-gold text-brand-gold text-xs font-manrope tracking-wider uppercase hover:bg-brand-gold hover:text-brand-black transition-colors"
                >
                  Return to Boutique
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center space-x-2 text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Billing Sector &bull; Invoice Generation</span>
                </div>
                <h3 className="font-cormorant text-3xl text-brand-warm-white font-light mb-4">
                  GENERATE BILL &amp; PACKAGING
                </h3>

                {/* Items in carry box summary */}
                <div className="max-h-36 overflow-y-auto space-y-2 mb-4 pr-1">
                  {carryBox.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex justify-between text-xs font-manrope border-b border-white/5 pb-2"
                    >
                      <span className="text-brand-warm-white">{item.product.name} (x{item.quantity})</span>
                      <span className="text-brand-gold">{formatPriceINR(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleGenerateBill} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-manrope tracking-wider text-brand-muted uppercase mb-1.5">
                      Patron Full Name for Bill &amp; Certificate
                    </label>
                    <input
                      type="text"
                      required
                      value={patronName}
                      onChange={(e) => setPatronName(e.target.value)}
                      placeholder="e.g. Laurent Morvan"
                      className="w-full bg-brand-surface border border-white/10 px-3.5 py-2.5 text-xs text-brand-warm-white focus:outline-none focus:border-brand-gold rounded-none"
                    />
                  </div>

                  <div className="bg-brand-surface/70 p-3 rounded-sm text-xs font-manrope space-y-1.5">
                    <div className="flex justify-between text-brand-muted">
                      <span>Subtotal</span>
                      <span className="text-brand-warm-white">{formatPriceINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-brand-muted">
                      <span>GST Taxes (18%)</span>
                      <span className="text-brand-warm-white">{formatPriceINR(tax)}</span>
                    </div>
                    <div className="flex justify-between text-brand-gold font-bold text-sm pt-1.5 border-t border-white/10">
                      <span>Total Amount Due</span>
                      <span>{formatPriceINR(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-luxury bg-brand-gold text-brand-black py-3.5 text-xs font-manrope font-semibold tracking-wider uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
                  >
                    <Receipt className="w-4 h-4" />
                    <span>Generate Bill &amp; Receive Flacons</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 8. STEPPED OUTSIDE CELEBRATION MODAL */}
      {/* ============================================================== */}
      {showExitCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-black/95 backdrop-blur-lg pointer-events-auto text-center">
          <div className="max-w-md w-full luxury-glass p-8 rounded-sm border border-brand-gold/60 shadow-2xl space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center text-brand-gold mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="font-cormorant text-4xl text-brand-warm-white tracking-wide">
              YOU HAVE STEPPED OUTSIDE
            </h3>
            <p className="text-xs font-manrope text-brand-gold tracking-[0.25em] uppercase">
              18 Place Vendôme &bull; Paris
            </p>
            <p className="text-xs sm:text-sm font-manrope text-brand-muted leading-relaxed">
              {isBillGenerated
                ? `Thank you, ${patronName}. Your bill was issued and your artisanal flacons are safely in your luxury carry bag!`
                : 'You have left the boutique. You can return anytime to explore our extraits or re-enter the virtual showroom.'}
            </p>

            <div className="pt-4 space-y-2.5">
              <button
                onClick={onExitBoutique}
                className="w-full btn-luxury bg-brand-gold text-brand-black py-3.5 text-xs font-manrope font-semibold tracking-[0.2em] uppercase hover:bg-brand-gold-light transition-all"
              >
                Return to Campaign Website
              </button>
              <button
                onClick={() => onSetShowExitCelebration(false)}
                className="w-full border border-white/20 text-brand-warm-white py-3 text-xs font-manrope tracking-wider uppercase hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                Re-Enter 3D Boutique
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
