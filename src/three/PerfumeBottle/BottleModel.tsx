import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBox, Cylinder } from '@react-three/drei';

interface BottleModelProps {
  fragranceId: string;
  autoRotate?: boolean;
}

const FRAGRANCE_PRESETS: Record<
  string,
  {
    name: string;
    subname: string;
    liquid: string;
    attenuation: string;
    accent: string;
    metal: string;
  }
> = {
  'aurelle-noir': {
    name: 'AURELLE NOIR',
    subname: 'EXTRAIT DE PARFUM',
    liquid: '#3a200a',
    attenuation: '#c99a4e',
    accent: '#D6B477',
    metal: '#D6B477',
  },
  'aurelle-amber': {
    name: 'AURELLE AMBER',
    subname: 'EXTRAIT DE PARFUM',
    liquid: '#d47c16',
    attenuation: '#f5c073',
    accent: '#E8CF9E',
    metal: '#E8CF9E',
  },
  'aurelle-bloom': {
    name: 'AURELLE BLOOM',
    subname: 'EXTRAIT DE PARFUM',
    liquid: '#8c293e',
    attenuation: '#fca2b4',
    accent: '#EBB6B6',
    metal: '#EBB6B6',
  },
  'aurelle-ocean': {
    name: 'AURELLE OCEAN',
    subname: 'EXTRAIT DE PARFUM',
    liquid: '#14465e',
    attenuation: '#75cbdb',
    accent: '#7FA8C9',
    metal: '#7FA8C9',
  },
};

/**
 * Procedurally generates a crisp, high-resolution gold foil embossed label texture
 */
function createLabelTexture(fragranceName: string, subname: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Matte Obsidian Black Background
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer Gold Foil Border
  ctx.strokeStyle = '#D6B477';
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  // Inner Thin Filigree Line
  ctx.strokeStyle = 'rgba(214, 180, 119, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

  // Corner Diamond Accents
  const drawDiamond = (x: number, y: number, s: number) => {
    ctx.fillStyle = '#E8CF9E';
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s, y);
    ctx.lineTo(x, y + s);
    ctx.lineTo(x - s, y);
    ctx.closePath();
    ctx.fill();
  };
  drawDiamond(32, 32, 8);
  drawDiamond(canvas.width - 32, 32, 8);
  drawDiamond(32, canvas.height - 32, 8);
  drawDiamond(canvas.width - 32, canvas.height - 32, 8);

  // Brand Name AURELLE
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5F0E8';
  ctx.font = '600 78px "Cormorant Garamond", serif';
  ctx.letterSpacing = '18px';
  ctx.fillText('AURELLE', canvas.width / 2, 170);

  // Gold Divider Line
  ctx.strokeStyle = '#D6B477';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 120, 205);
  ctx.lineTo(canvas.width / 2 + 120, 205);
  ctx.stroke();

  // Haute Parfumerie
  ctx.fillStyle = '#D6B477';
  ctx.font = '400 28px "Manrope", sans-serif';
  ctx.letterSpacing = '10px';
  ctx.fillText('HAUTE PARFUMERIE', canvas.width / 2, 260);

  // Fragrance Name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 42px "Cormorant Garamond", serif';
  ctx.letterSpacing = '12px';
  ctx.fillText(fragranceName.replace('AURELLE ', ''), canvas.width / 2, 345);

  // Subtitle / Volume
  ctx.fillStyle = 'rgba(214, 180, 119, 0.75)';
  ctx.font = '300 22px "Manrope", sans-serif';
  ctx.letterSpacing = '6px';
  ctx.fillText(`${subname}  •  100 ML  3.4 FL.OZ.`, canvas.width / 2, 410);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function BottleModel({ fragranceId, autoRotate = true }: BottleModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  const preset = FRAGRANCE_PRESETS[fragranceId] || FRAGRANCE_PRESETS['aurelle-noir'];

  // Generate dynamic gold embossed label texture
  const labelTexture = useMemo(() => {
    return createLabelTexture(preset.name, preset.subname);
  }, [preset.name, preset.subname]);

  // Clean up texture on change
  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  // Smooth floating, auto-rotation, and interactive mouse parallax
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Gentle vertical floating breathe
    const time = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(time * 1.3) * 0.05 - 0.25;

    // Mouse tilt tracking
    const pointer = state.pointer;
    targetRotation.current.x = -pointer.y * 0.12;
    targetRotation.current.y = pointer.x * 0.25;

    // Auto rotate around Y axis if enabled
    if (autoRotate) {
      groupRef.current.rotation.y += delta * 0.38;
    } else {
      // Smoothly damp toward pointer tilt
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotation.current.y,
        4,
        delta
      );
    }

    // Subtle pitch tilt toward cursor
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      4,
      delta
    );
  });

  // Physical Glass Material (Crystal Flacon with high transmission & clearcoat)
  const glassMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      transmission: 0.98,
      opacity: 1,
      transparent: true,
      roughness: 0.02,
      metalness: 0.0,
      ior: 1.54, // Flint optical crystal
      thickness: 1.8, // Heavy solid glass feel
      specularIntensity: 1.6,
      specularColor: new THREE.Color('#ffffff'),
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.2,
      attenuationDistance: 2.2,
      attenuationColor: new THREE.Color('#fbf8f2'),
    });
  }, []);

  // Liquid Physical Material (Refractive depth with volumetric absorption)
  const liquidMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: preset.liquid,
      transmission: 0.82,
      transparent: true,
      roughness: 0.06,
      metalness: 0.05,
      ior: 1.39, // Perfume alcohol & essential oils IOR
      thickness: 1.4,
      attenuationDistance: 0.75,
      attenuationColor: new THREE.Color(preset.attenuation),
      specularIntensity: 1.4,
      specularColor: new THREE.Color('#ffffff'),
      clearcoat: 0.8,
      envMapIntensity: 1.8,
    });
  }, [preset]);

  // Champagne Gold Metallic Material (Cap, collar, nozzle)
  const goldMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: preset.metal,
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 2.5,
    });
  }, [preset.metal]);

  // Obsidian Enamel / Brushed Dark Insert Material
  const obsidianMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#0d0d0d',
      metalness: 0.7,
      roughness: 0.15,
      envMapIntensity: 1.2,
    });
  }, []);

  // Frosted internal dip tube
  const tubeMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      transmission: 0.92,
      roughness: 0.25,
      transparent: true,
      opacity: 0.55,
      ior: 1.42,
    });
  }, []);

  // Label Material with dynamic texture
  const labelMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: labelTexture,
      roughness: 0.35,
      metalness: 0.3,
      transparent: true,
      envMapIntensity: 1.0,
    });
  }, [labelTexture]);

  return (
    <group ref={groupRef} castShadow receiveShadow>
      {/* ============================================================== */}
      {/* 1. SOLID CRYSTAL BASE ("SEMELLE DE VERRE") — HEAVY WEIGHT FOOT */}
      {/* ============================================================== */}
      {/* In luxury perfumery, the bottom 25% is thick solid crystal */}
      <RoundedBox
        args={[1.72, 0.55, 0.96]}
        radius={0.08}
        smoothness={6}
        position={[0, -0.65, 0]}
        material={glassMaterial}
      />

      {/* ============================================================== */}
      {/* 2. MAIN CRYSTAL FLACON (OUTER CHAMFERED GLASS BODY) */}
      {/* ============================================================== */}
      <RoundedBox
        args={[1.72, 1.85, 0.96]}
        radius={0.09}
        smoothness={6}
        position={[0, 0.5, 0]}
        material={glassMaterial}
      />

      {/* ============================================================== */}
      {/* 3. INNER PERFUME LIQUID CAVITY */}
      {/* ============================================================== */}
      {/* Sits right above the solid crystal base, leaving a headspace */}
      <mesh ref={liquidRef} position={[0, 0.38, 0]} material={liquidMaterial}>
        <boxGeometry args={[1.48, 1.45, 0.74]} />
      </mesh>

      {/* Subtle Liquid Surface Meniscus (Slight curvature at top) */}
      <mesh position={[0, 1.11, 0]} material={liquidMaterial}>
        <cylinderGeometry args={[0.36, 0.36, 0.04, 32]} />
      </mesh>

      {/* ============================================================== */}
      {/* 4. INTERNAL ATOMIZER DIP TUBE */}
      {/* ============================================================== */}
      {/* Thin polymer tube extending from pump through liquid to base */}
      <Cylinder
        args={[0.022, 0.022, 1.95, 16]}
        position={[0.02, 0.35, 0]}
        rotation={[0, 0, 0.02]}
        material={tubeMaterial}
      />

      {/* Internal Spray Valve Spring & Bead mechanism */}
      <Cylinder
        args={[0.065, 0.065, 0.22, 16]}
        position={[0, 1.35, 0]}
        material={goldMaterial}
      />

      {/* ============================================================== */}
      {/* 5. BOTTLE GLASS SHOULDER & REFINED STEPPED NECK */}
      {/* ============================================================== */}
      <Cylinder
        args={[0.42, 0.52, 0.26, 32]}
        position={[0, 1.5, 0]}
        material={glassMaterial}
      />

      {/* ============================================================== */}
      {/* 6. CHAMPAGNE GOLD ATOMIZER COLLAR & KNURLED ACCENT */}
      {/* ============================================================== */}
      {/* Lower Polished Collar */}
      <Cylinder
        args={[0.4, 0.4, 0.18, 32]}
        position={[0, 1.68, 0]}
        material={goldMaterial}
      />
      {/* Upper Fine Ring Ridge */}
      <Cylinder
        args={[0.42, 0.42, 0.04, 32]}
        position={[0, 1.76, 0]}
        material={goldMaterial}
      />
      {/* Spray Nozzle Orifice Stem */}
      <Cylinder
        args={[0.12, 0.12, 0.2, 24]}
        position={[0, 1.84, 0]}
        material={goldMaterial}
      />

      {/* ============================================================== */}
      {/* 7. WEIGHTED ARCHITECTURAL CAP (OCTAGONAL BEVELED GOLD & OBSIDIAN) */}
      {/* ============================================================== */}
      <group position={[0, 2.24, 0]}>
        {/* Main Beveled Champagne Gold Outer Shell */}
        <RoundedBox
          args={[1.08, 0.72, 0.76]}
          radius={0.06}
          smoothness={5}
          position={[0, 0, 0]}
          material={goldMaterial}
        />

        {/* Lower Stepped Gold Band */}
        <Cylinder
          args={[0.44, 0.44, 0.09, 32]}
          position={[0, -0.38, 0]}
          material={goldMaterial}
        />

        {/* Top Inset Obsidian Black Enamel Crest Plaque */}
        <RoundedBox
          args={[0.9, 0.08, 0.6]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.36, 0]}
          material={obsidianMaterial}
        />

        {/* Gold Monogram "A" Embossed Diamond on top of cap */}
        <mesh position={[0, 0.41, 0]} rotation={[-Math.PI / 2, 0, 0]} material={goldMaterial}>
          <ringGeometry args={[0.04, 0.14, 4]} />
        </mesh>
      </group>

      {/* ============================================================== */}
      {/* 8. EMBOSSED GOLD-FOIL BRAND LABEL (FRONT FACE) */}
      {/* ============================================================== */}
      <group position={[0, 0.45, 0.495]}>
        {/* Beveled Gold Backplate Rim */}
        <RoundedBox
          args={[1.28, 0.94, 0.015]}
          radius={0.02}
          smoothness={2}
          position={[0, 0, 0]}
          material={goldMaterial}
        />

        {/* Dynamic High-Resolution Printed Foil Label */}
        <mesh position={[0, 0, 0.009]} material={labelMaterial}>
          <planeGeometry args={[1.22, 0.88]} />
        </mesh>
      </group>

      {/* ============================================================== */}
      {/* 9. UNDER-STAGE RADIANT GLOW & SUBTLE AMBIENT LIGHT */}
      {/* ============================================================== */}
      <pointLight
        position={[0, -0.7, 0]}
        color={preset.attenuation}
        intensity={1.2}
        distance={2.8}
      />
    </group>
  );
}
