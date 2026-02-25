import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  OrbitControls,
  useGLTF,
  Environment,
  useProgress,
  Html,
} from '@react-three/drei';

// Préchargement immédiat pour réduire le temps d'attente
useGLTF.preload('/images/glove-v2.glb');

// ── Modèle 3D ─────────────────────────────────────────────────────────────────
// Couleur cuir noir tactique (d'après photo référence)
const GLOVE_COLOR    = new THREE.Color('#0e0e0e');
const GLOVE_COLOR_MESH = new THREE.Color('#141414'); // zones mesh légèrement plus claires

function GloveModel() {
  const { scene } = useGLTF('/images/glove-v2.glb');
  const ref = useRef();

  // Application des couleurs sur tous les matériaux du modèle
  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          mat.color.set(GLOVE_COLOR);
          mat.roughness = 0.82;
          mat.metalness = 0.04;
          mat.needsUpdate = true;
        });
      }
    });
  }, [scene]);

  // Légère oscillation verticale en continu (effet "lévitation")
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.06 - 0.3;
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={2.0}
      rotation={[-0.1, 0.4, 0.05]}
    />
  );
}

// ── Indicateur de chargement (rendu en HTML dans le Canvas) ───────────────────
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-electric border-t-transparent rounded-full animate-spin" />
        <span className="text-white/50 text-xs font-mono tabular-nums">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

// ── Composant principal exporté ───────────────────────────────────────────────
export default function GloveViewer() {
  return (
    <div
      className="relative w-full h-[540px] sm:h-[660px] md:h-[760px] lg:h-[880px]
                 cursor-grab active:cursor-grabbing overflow-visible"
    >
      {/* Ombre blanche / halo derrière le gant */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
        style={{ zIndex: 0 }}
      >
        <div
          className="w-[95%] aspect-[4/5] max-w-[560px] max-h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.12) 35%, transparent 65%)',
            filter: 'blur(28px)',
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full">
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* ── Lumières ───────────────────────────────────────────────────── */}
        {/* Lumière ambiante douce */}
        <ambientLight intensity={0.35} />

        {/* Lumière principale — blanche, depuis le haut-droit */}
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.4}
          color="#ffffff"
          castShadow
        />

        {/* Contre-lumière — bleu électrique pour l'ambiance Hero */}
        <directionalLight
          position={[-4, -1, -3]}
          intensity={0.5}
          color="#1D72E8"
        />

        {/* Point de lumière avant pour les reflets */}
        <pointLight position={[0, 2, 3]} intensity={0.4} color="#4fa8ff" />

        {/* ── Modèle ─────────────────────────────────────────────────────── */}
        <Suspense fallback={<Loader />}>
          <GloveModel />

          {/* IBL (Image-Based Lighting) pour les reflets matière */}
          <Environment preset="studio" />
        </Suspense>

        {/* ── Contrôles orbitaux ─────────────────────────────────────────── */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.4}
          enableZoom
          enablePan={false}
          minDistance={2.5}
          maxDistance={9}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
          makeDefault
        />
      </Canvas>
      </div>
    </div>
  );
}
