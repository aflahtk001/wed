import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface InputRefState {
  pointerX: number;
  pointerY: number;
  scrollY: number;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Small slender olive leaf with stem */
function createOliveLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.16);
  shape.lineTo(0.006, -0.1);
  shape.bezierCurveTo(0.052, -0.04, 0.05, 0.06, 0, 0.15);
  shape.bezierCurveTo(-0.05, 0.06, -0.052, -0.04, -0.006, -0.1);
  shape.closePath();

  const geom = new THREE.ShapeGeometry(shape, 10);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, x * x * 1.3 - y * y * 0.2);
  }
  geom.computeVertexNormals();
  return geom;
}

/** Tiny 4-point celestial sparkle (✦) */
function createSparkleGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const outer = 0.085;
  const inner = 0.018;
  shape.moveTo(0, outer);
  shape.quadraticCurveTo(inner, inner, outer, 0);
  shape.quadraticCurveTo(inner, -inner, 0, -outer);
  shape.quadraticCurveTo(-inner, -inner, -outer, 0);
  shape.quadraticCurveTo(-inner, inner, 0, outer);

  return new THREE.ShapeGeometry(shape, 8);
}

interface DriftingItem {
  x: number;
  baseY: number;
  z: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  scale: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  scrollFactor: number;
  depthParallax: number;
}

function buildItems(
  count: number,
  seedOffset: number,
  scaleRange: [number, number],
  edgeBias = false
): DriftingItem[] {
  return Array.from({ length: count }, (_, i) => {
    const s = seedOffset + i * 19;
    // Optionally bias leaves toward left/right edges so the couple portrait stays clear
    let x = (seeded(s + 1) - 0.5) * 4.4;
    if (edgeBias) {
      const side = i % 2 === 0 ? -1 : 1;
      x = side * (0.85 + seeded(s + 1) * 1.35);
    }

    return {
      x,
      baseY: (seeded(s + 2) - 0.5) * 10,
      z: (seeded(s + 3) - 0.5) * 1.4 - 0.3,
      speed: 0.09 + seeded(s + 4) * 0.12,
      swayAmp: 0.12 + seeded(s + 5) * 0.18,
      swayFreq: 0.3 + seeded(s + 6) * 0.35,
      phase: seeded(s + 7) * Math.PI * 2,
      scale: scaleRange[0] + seeded(s + 8) * (scaleRange[1] - scaleRange[0]),
      rotSpeedX: (seeded(s + 9) - 0.5) * 0.32,
      rotSpeedY: (seeded(s + 10) - 0.5) * 0.45,
      rotSpeedZ: (seeded(s + 11) - 0.5) * 0.25,
      scrollFactor: 0.0018 + seeded(s + 12) * 0.0015,
      depthParallax: 0.08 + seeded(s + 13) * 0.14,
    };
  });
}

const AmbientLayer: React.FC<{
  geometry: THREE.BufferGeometry;
  items: DriftingItem[];
  color: string;
  opacity: number;
  flatTwinkle?: boolean;
  inputRef: React.RefObject<InputRefState>;
  reducedMotion: boolean;
}> = ({
  geometry,
  items,
  color,
  opacity,
  flatTwinkle = false,
  inputRef,
  reducedMotion,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const { scrollY, pointerX, pointerY } = inputRef.current;

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      pointerX,
      Math.min(1, delta * 3)
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      pointerY,
      Math.min(1, delta * 3)
    );

    const span = 10;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const rawY =
        item.baseY -
        t * item.speed -
        scrollY * item.scrollFactor +
        smoothPointer.current.y * item.depthParallax;
      const wrappedY = ((((rawY + span / 2) % span) + span) % span) - span / 2;
      const swayX =
        item.x +
        Math.sin(t * item.swayFreq + item.phase) * item.swayAmp +
        smoothPointer.current.x * item.depthParallax;

      dummy.position.set(swayX, wrappedY, item.z);

      if (flatTwinkle) {
        dummy.rotation.set(0, 0, item.phase + t * item.rotSpeedZ);
        const pulse = reducedMotion
          ? 1
          : 0.8 + Math.sin(t * 1.5 + item.phase) * 0.25;
        dummy.scale.setScalar(item.scale * pulse);
      } else {
        dummy.rotation.set(
          item.phase * 0.4 + t * item.rotSpeedX,
          item.phase + t * item.rotSpeedY,
          Math.sin(t * 0.4 + item.phase) * 0.35
        );
        dummy.scale.setScalar(item.scale);
      }

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, items.length]}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </instancedMesh>
  );
};

/**
 * Simple, delicate ambient floating elements (small olive leaves, tiny 4-point sparkles,
 * and soft golden-hour light motes) that frame the invitation without obstructing portraits.
 */
const SimpleAmbientSymbols: React.FC<{
  inputRef: React.RefObject<InputRefState>;
  reducedMotion: boolean;
}> = ({ inputRef, reducedMotion }) => {
  const leafGeom = useMemo(() => createOliveLeafGeometry(), []);
  const sparkleGeom = useMemo(() => createSparkleGeometry(), []);
  const moteGeom = useMemo(() => new THREE.CircleGeometry(0.024, 14), []);

  const leafItems = useMemo(() => buildItems(12, 100, [0.38, 0.58], true), []);
  const sparkleItems = useMemo(() => buildItems(16, 300, [0.22, 0.42], false), []);
  const moteItems = useMemo(() => buildItems(20, 500, [0.6, 1.15], false), []);

  useEffect(() => {
    return () => {
      leafGeom.dispose();
      sparkleGeom.dispose();
      moteGeom.dispose();
    };
  }, [leafGeom, sparkleGeom, moteGeom]);

  return (
    <>
      <AmbientLayer
        geometry={leafGeom}
        items={leafItems}
        color="#878D6D"
        opacity={0.38}
        inputRef={inputRef}
        reducedMotion={reducedMotion}
      />
      <AmbientLayer
        geometry={sparkleGeom}
        items={sparkleItems}
        color="#EBD49E"
        opacity={0.46}
        flatTwinkle
        inputRef={inputRef}
        reducedMotion={reducedMotion}
      />
      <AmbientLayer
        geometry={moteGeom}
        items={moteItems}
        color="#F3DFB2"
        opacity={0.34}
        flatTwinkle
        inputRef={inputRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
};

function checkWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(
      testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

export const ThreeCanvasOverlay: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady] = useState(checkWebGLSupport);
  const inputRef = useRef<InputRefState>({
    pointerX: 0,
    pointerY: 0,
    scrollY: 0,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const handleScroll = () => {
      inputRef.current.scrollY = window.scrollY || 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      inputRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      inputRef.current.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        const normX = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
        const normY = THREE.MathUtils.clamp((e.beta - 45) / 35, -1, 1);
        inputRef.current.pointerX = normX;
        inputRef.current.pointerY = -normY;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, {
      passive: true,
    });

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, []);

  if (!webglReady) return null;

  return (
    <CanvasErrorBoundary>
      <div
        aria-hidden="true"
        className="three-overlay fixed inset-0 pointer-events-none z-20 flex justify-center"
      >
        <div className="w-full max-w-[430px] h-full pointer-events-none">
          <Canvas
            className="pointer-events-none"
            style={{ pointerEvents: 'none', touchAction: 'auto' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.2], fov: 45 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            <SimpleAmbientSymbols
              inputRef={inputRef}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
};
