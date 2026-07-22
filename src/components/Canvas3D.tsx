import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  isDark: boolean;
  mousePos: { x: number; y: number };
}

/**
 * 3D Interactive Black Hole Component
 * Renders an Event Horizon dark void, a swirling Accretion Disk particle spiral,
 * and a Gravitational Lensing photon ring responding to mouse gravity.
 */
function BlackHole({ isDark, mousePos }: SceneProps) {
  const eventHorizonRef = useRef<THREE.Mesh>(null!);
  const accretionRingRef = useRef<THREE.Mesh>(null!);
  const outerLensRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  // Swirling Accretion Disk Particles
  const particleCount = 2000;
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const cyan = new THREE.Color(isDark ? '#00f2fe' : '#007aff');
    const purple = new THREE.Color(isDark ? '#e100ff' : '#5856d6');
    const magenta = new THREE.Color('#af52de');

    for (let i = 0; i < particleCount; i++) {
      // Spiral accretion disk math
      const radius = 1.2 + Math.random() * 3.8;
      const spinAngle = radius * 4.0;
      const branchAngle = ((i % 4) / 4) * Math.PI * 2;
      const angle = branchAngle + spinAngle + (Math.random() - 0.5) * 0.5;

      // Position in disc with slight vertical noise
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.25 * (radius * 0.5);
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      // Color gradient depending on distance from event horizon
      const mixRatio = (radius - 1.2) / 3.8;
      let particleColor = new THREE.Color();
      if (mixRatio < 0.3) {
        particleColor.lerpColors(cyan, purple, mixRatio / 0.3);
      } else {
        particleColor.lerpColors(purple, magenta, (mixRatio - 0.3) / 0.7);
      }

      col[i * 3] = particleColor.r;
      col[i * 3 + 1] = particleColor.g;
      col[i * 3 + 2] = particleColor.b;
    }
    return { positions: pos, colors: col };
  }, [particleCount, isDark]);

  useFrame((state, delta) => {
    // Rotation of the accretion disk & event horizon
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.4;
    }
    if (accretionRingRef.current) {
      accretionRingRef.current.rotation.z += delta * 0.2;
      accretionRingRef.current.rotation.x = Math.PI / 2.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
    if (outerLensRef.current) {
      outerLensRef.current.rotation.z -= delta * 0.15;
    }

    // Gravitational tilt based on mouse interaction
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.35 + mousePos.y * 0.3,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mousePos.x * 0.4,
      0.04
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, -1]}>
      {/* 1. Core Event Horizon Void */}
      <mesh ref={eventHorizonRef} scale={1.2}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial color="#020205" />
      </mesh>

      {/* 2. Gravitational Photon Ring Glow */}
      <mesh scale={1.28}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={isDark ? "#00f2fe" : "#007aff"}
          side={THREE.BackSide}
          transparent={true}
          opacity={0.35}
        />
      </mesh>

      {/* 3. Accretion Disk Glowing Torus Ring */}
      <mesh ref={accretionRingRef} rotation={[Math.PI / 2.3, 0, 0]} scale={1.8}>
        <ringGeometry args={[0.8, 2.2, 64]} />
        <meshBasicMaterial
          color={isDark ? "#00f2fe" : "#007aff"}
          side={THREE.DoubleSide}
          transparent={true}
          opacity={isDark ? 0.35 : 0.25}
          wireframe={true}
        />
      </mesh>

      {/* 4. Gravitational Lensing Outer Ring */}
      <mesh ref={outerLensRef} rotation={[Math.PI / 3, Math.PI / 4, 0]} scale={2.4}>
        <torusGeometry args={[1.4, 0.05, 16, 100]} />
        <meshStandardMaterial
          color={isDark ? "#e100ff" : "#af52de"}
          emissive={isDark ? "#e100ff" : "#5856d6"}
          emissiveIntensity={0.8}
          transparent={true}
          opacity={0.6}
        />
      </mesh>

      {/* 5. Swirling Spiral Particles */}
      <Points ref={particlesRef} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={isDark ? 0.05 : 0.045}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={isDark ? 0.85 : 0.7}
        />
      </Points>
    </group>
  );
}

export const Canvas3D: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={isDark ? 0.5 : 1.2} />
        <directionalLight position={[10, 10, 5]} intensity={isDark ? 1.0 : 1.8} color="#00f2fe" />
        <pointLight position={[0, 0, 0]} intensity={2.5} color="#e100ff" />
        <BlackHole isDark={isDark} mousePos={mousePos} />
      </Canvas>
    </div>
  );
};
