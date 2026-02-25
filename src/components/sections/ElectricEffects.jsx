import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const ELECTRIC_BLUE = 0x1d72e8;
const ELECTRIC_YELLOW = 0xf5c842;
const WHITE_COLOR = 0xdbeeff;

// Génère un chemin en zigzag façon éclair + couleurs (dégradé bleu → jaune)
function createBoltPath(start, end, segments = 6, withColors = false) {
  const points = [start.clone()];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t);
    const amp = 0.08 * (1 - Math.abs(t - 0.5) * 2);
    p.x += (Math.random() - 0.5) * amp;
    p.y += (Math.random() - 0.5) * amp;
    p.z += (Math.random() - 0.5) * amp;
    points.push(p);
  }
  points.push(end.clone());
  const pts = points.map((v) => [v.x, v.y, v.z]);
  if (!withColors) return { points: pts, colors: null };
  // Dégradé bleu → blanc (centre) → jaune
  const colors = points.map((_, i) => {
    const t = i / (points.length - 1);
    if (t < 0.5) {
      return new THREE.Color().lerpColors(
        new THREE.Color(ELECTRIC_BLUE),
        new THREE.Color(WHITE_COLOR),
        t * 2
      );
    }
    return new THREE.Color().lerpColors(
      new THREE.Color(WHITE_COLOR),
      new THREE.Color(ELECTRIC_YELLOW),
      (t - 0.5) * 2
    );
  });
  return { points: pts, colors };
}

function SingleBolt({ start, end, seed }) {
  const lineRef = useRef();
  const flashRef = useRef({ nextFlash: seed, visible: false });
  const { points, colors } = useMemo(
    () => createBoltPath(start, end, 6, true),
    []
  );

  useFrame(({ clock }) => {
    if (!lineRef.current?.material) return;
    const t = clock.elapsedTime;
    const state = flashRef.current;
    if (state.visible) {
      state.visibleUntil ??= t + 0.04 + Math.random() * 0.03;
      if (t > state.visibleUntil) {
        state.visible = false;
        state.visibleUntil = undefined;
        state.nextFlash = t + 0.15 + Math.random() * 0.4;
      }
    } else if (t > state.nextFlash) {
      state.visible = true;
      state.visibleUntil = undefined;
    }
    lineRef.current.material.opacity = state.visible ? 0.9 : 0;
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      vertexColors={colors}
      color={0xffffff}
      lineWidth={1.5}
      transparent
      opacity={0}
    />
  );
}

function SparkBolt({ start, end }) {
  const lineRef = useRef();
  const flashRef = useRef({ phase: Math.random() * Math.PI * 2 });
  const { points, colors } = useMemo(
    () => createBoltPath(start, end, 4, true),
    []
  );

  useFrame(({ clock }) => {
    if (!lineRef.current?.material) return;
    const t = clock.elapsedTime + flashRef.current.phase;
    const pulse = Math.max(0, Math.sin(t * 12) * 0.9);
    lineRef.current.material.opacity = pulse * 0.7;
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      vertexColors={colors}
      color={0xffffff}
      lineWidth={1}
      transparent
      opacity={0}
    />
  );
}

// Positions des éclairs autour du gant — direction vers le haut (end.y > start.y)
const BOLT_CONFIG = [
  { start: [0.4, 0.1, 0.15], end: [0.5, 0.35, 0.4] },
  { start: [-0.35, 0.05, 0.1], end: [-0.45, 0.3, 0.35] },
  { start: [0.2, 0.25, 0.25], end: [0.3, 0.5, 0.5] },
  { start: [-0.25, 0.2, 0.2], end: [-0.35, 0.45, 0.45] },
  { start: [0.15, -0.05, 0.35], end: [0.25, 0.25, 0.55] },
  { start: [-0.2, -0.05, 0.3], end: [-0.3, 0.2, 0.5] },
];

export default function ElectricEffects() {
  return (
    <group position={[0, -0.3, 0]}>
      {BOLT_CONFIG.map((cfg, i) => (
        <SingleBolt
          key={i}
          start={new THREE.Vector3(...cfg.start)}
          end={new THREE.Vector3(...cfg.end)}
          seed={i * 0.3}
        />
      ))}
      {/* Petits éclairs blancs plus fréquents */}
      {BOLT_CONFIG.slice(0, 3).map((cfg, i) => (
        <SparkBolt
          key={`spark-${i}`}
          start={new THREE.Vector3(
            cfg.start[0] + 0.05,
            cfg.start[1],
            cfg.start[2]
          )}
          end={new THREE.Vector3(
            cfg.end[0] - 0.02,
            cfg.end[1] + 0.02,
            cfg.end[2]
          )}
        />
      ))}
    </group>
  );
}
