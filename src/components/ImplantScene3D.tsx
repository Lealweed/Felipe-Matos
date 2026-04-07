import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Titanium Implant - Gray textured surface with polished collar (like reference)
function TitaniumImplant({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Create wide, deep thread geometry like in the reference image
  const threadGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 200;
    const height = 3.2;
    const baseRadius = 0.28;
    const tipRadius = 0.06;
    const threadDepth = 0.06;
    const threadCount = 16;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      
      // Smooth taper curve
      const taperFactor = Math.pow(t, 0.85);
      const taperRadius = baseRadius - (baseRadius - tipRadius) * taperFactor;
      
      // Wide, rounded thread profile like reference
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadWave = (Math.cos(threadPhase) + 1) * 0.5;
      const threadOffset = threadWave * threadDepth * (1 - t * 0.4);
      
      points.push(new THREE.Vector2(taperRadius + threadOffset, y));
    }

    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Polished metallic collar at the top
  const collarGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.32, 0.25),
      new THREE.Vector2(0.34, 0.22),
      new THREE.Vector2(0.34, 0.08),
      new THREE.Vector2(0.32, 0.05),
      new THREE.Vector2(0.28, 0),
    ];
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Internal connection hole
  const holeGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(0.14, 0.14, 0.3, 32, 1, true);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main threaded body - Matte gray titanium with rougher texture */}
      <mesh geometry={threadGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#5a5f66"
          metalness={0.85}
          roughness={0.55}
          envMapIntensity={1.2}
        />
      </mesh>
      
      {/* Polished chrome collar */}
      <mesh geometry={collarGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#b8c0c8"
          metalness={1}
          roughness={0.08}
          envMapIntensity={3}
          clearcoat={0.8}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Dark inner hole */}
      <mesh geometry={holeGeometry} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.9} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

// Gold Abutment - Bright golden finish with hexagonal shape (like reference)
function GoldAbutment({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Main gold body with wider shape
  const abutmentGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.15, 0.55),
      new THREE.Vector2(0.18, 0.5),
      new THREE.Vector2(0.28, 0.4),
      new THREE.Vector2(0.32, 0.25),
      new THREE.Vector2(0.3, 0.1),
      new THREE.Vector2(0.22, 0),
    ];
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Hexagonal feature in the middle (decorative groove)
  const hexGrooveGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.26;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false });
  }, []);

  // Lower threaded connection
  const connectionGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 60;
    const height = 0.5;
    const radius = 0.12;
    const threadDepth = 0.015;
    const threadCount = 10;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadOffset = Math.cos(threadPhase) * threadDepth;
      points.push(new THREE.Vector2(radius + threadOffset, y));
    }
    return new THREE.LatheGeometry(points, 48);
  }, []);

  // Upper threaded post for screw
  const upperPostGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 40;
    const height = 0.35;
    const radius = 0.08;
    const threadDepth = 0.01;
    const threadCount = 8;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * height + 0.55;
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadOffset = Math.cos(threadPhase) * threadDepth;
      points.push(new THREE.Vector2(radius + threadOffset, y));
    }
    return new THREE.LatheGeometry(points, 48);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main gold body */}
      <mesh geometry={abutmentGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#d4a84b"
          metalness={1}
          roughness={0.15}
          envMapIntensity={3}
          clearcoat={0.3}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Hexagonal groove band */}
      <mesh geometry={hexGrooveGeometry} position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#c49a40"
          metalness={1}
          roughness={0.25}
          envMapIntensity={2}
        />
      </mesh>
      
      {/* Lower threaded connection */}
      <mesh geometry={connectionGeometry} castShadow>
        <meshPhysicalMaterial
          color="#a08535"
          metalness={1}
          roughness={0.2}
          envMapIntensity={2}
        />
      </mesh>

      {/* Upper threaded post */}
      <mesh geometry={upperPostGeometry} castShadow>
        <meshPhysicalMaterial
          color="#b8c0c8"
          metalness={1}
          roughness={0.12}
          envMapIntensity={2.5}
        />
      </mesh>
    </group>
  );
}

// Small Retention Screw
function RetentionScrew({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Screw head
  const headGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(0.07, 0.08, 0.06, 32);
  }, []);

  // Threaded body
  const bodyGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 50;
    const height = 0.4;
    const radius = 0.045;
    const threadDepth = 0.008;
    const threadCount = 12;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadOffset = Math.cos(threadPhase) * threadDepth;
      points.push(new THREE.Vector2(radius + threadOffset, y));
    }
    points.push(new THREE.Vector2(0.01, -height - 0.02));
    return new THREE.LatheGeometry(points, 32);
  }, []);

  // Hex socket
  const socketGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.035;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false });
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Screw head */}
      <mesh geometry={headGeometry} position={[0, 0.03, 0]} castShadow>
        <meshPhysicalMaterial
          color="#c8d0d8"
          metalness={1}
          roughness={0.08}
          envMapIntensity={3}
          clearcoat={0.6}
        />
      </mesh>

      {/* Hex socket */}
      <mesh geometry={socketGeometry} position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#2a2a2a" metalness={0.5} roughness={0.8} />
      </mesh>
      
      {/* Threaded body */}
      <mesh geometry={bodyGeometry} castShadow>
        <meshPhysicalMaterial
          color="#b0b8c0"
          metalness={1}
          roughness={0.15}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  );
}

// Porcelain Crown - Cream/white glossy molar shape (like reference)
function PorcelainCrown({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Anatomical molar crown shape like reference
  const crownGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 70;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * 1.2;
      
      let radius;
      if (t < 0.1) {
        // Bottom margin
        radius = 0.12 + t * 2.5;
      } else if (t < 0.35) {
        // Cervical emergence
        const localT = (t - 0.1) / 0.25;
        radius = 0.37 + Math.sin(localT * Math.PI * 0.5) * 0.08;
      } else if (t < 0.65) {
        // Wide body
        const localT = (t - 0.35) / 0.3;
        const bulge = Math.sin(localT * Math.PI) * 0.03;
        radius = 0.45 + bulge - localT * 0.02;
      } else if (t < 0.85) {
        // Cusp transition
        const localT = (t - 0.65) / 0.2;
        radius = 0.43 - localT * 0.15;
      } else {
        // Rounded top
        const localT = (t - 0.85) / 0.15;
        radius = 0.28 * Math.cos(localT * Math.PI * 0.5);
      }
      
      // Add subtle anatomical irregularity
      const bump = Math.sin(t * 8) * 0.01 + Math.sin(t * 13) * 0.005;
      
      points.push(new THREE.Vector2(Math.max(0.01, radius + bump), y));
    }
    
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Inner cavity
  const cavityGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.12, 0),
      new THREE.Vector2(0.2, 0.05),
      new THREE.Vector2(0.25, 0.2),
      new THREE.Vector2(0.22, 0.4),
      new THREE.Vector2(0.15, 0.5),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Outer enamel - creamy white porcelain */}
      <mesh geometry={crownGeometry} castShadow receiveShadow>
        <MeshTransmissionMaterial
          color="#faf5ed"
          thickness={0.5}
          roughness={0.1}
          transmission={0.25}
          ior={1.5}
          chromaticAberration={0.008}
          anisotropy={0.05}
          distortion={0}
          distortionScale={0}
          temporalDistortion={0}
          backside={false}
          attenuationDistance={0.8}
          attenuationColor="#f5ebe0"
        />
      </mesh>

      {/* Inner surface */}
      <mesh geometry={cavityGeometry}>
        <meshStandardMaterial
          color="#e8e0d5"
          roughness={0.5}
          metalness={0}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// Main Assembly with horizontal exploded view (like reference image)
function ImplantAssembly3D({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Horizontal positions for exploded view (left to right)
  // Progress 0: fully exploded, Progress 1: fully assembled
  const spacing = 2.5;
  const assemblyProgress = Math.min(1, scrollProgress * 1.2);
  
  // Implant starts far left, others come in from right
  const implantX = -spacing * 1.5 * (1 - assemblyProgress);
  const abutmentX = spacing * 0.5 * (1 - assemblyProgress);
  const screwX = spacing * 1.0 * (1 - assemblyProgress);
  const crownX = spacing * 1.8 * (1 - assemblyProgress);

  // Vertical positions (all align when assembled)
  const baseY = -1.5;
  const abutmentY = baseY + 0.15;
  const screwY = baseY + 0.65;
  const crownY = baseY + 0.55;

  // Subtle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08 - 0.3;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.03;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.25, -0.3, 0.15]} position={[0, 0.5, 0]} scale={1.1}>
      {/* Titanium Implant (leftmost) */}
      <TitaniumImplant position={[implantX, baseY, 0]} />
      
      {/* Gold Abutment */}
      <GoldAbutment position={[abutmentX, abutmentY, 0]} />
      
      {/* Small Screw */}
      <RetentionScrew position={[screwX, screwY, 0]} />
      
      {/* Porcelain Crown (rightmost) */}
      <PorcelainCrown position={[crownX, crownY, 0]} />
    </group>
  );
}

// Studio Lighting - Warm/neutral like reference
function StudioLighting() {
  return (
    <>
      {/* Main key light - warm white */}
      <spotLight
        position={[6, 8, 6]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        color="#fff8f0"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      {/* Fill light - softer */}
      <spotLight
        position={[-5, 5, 4]}
        angle={0.5}
        penumbra={1}
        intensity={1.2}
        color="#f0f5ff"
      />
      
      {/* Rim light from behind */}
      <spotLight
        position={[0, 4, -6]}
        angle={0.4}
        penumbra={0.8}
        intensity={1.5}
        color="#e0e8f0"
      />
      
      {/* Bottom fill */}
      <pointLight
        position={[0, -4, 3]}
        intensity={0.4}
        color="#d0d8e0"
      />
      
      {/* Ambient */}
      <ambientLight intensity={0.12} color="#e8f0f8" />
    </>
  );
}

// Professional studio environment
function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={1.5}
        position={[5, 5, -2]}
        scale={[6, 6, 1]}
        rotation-y={Math.PI / 2}
        color="#ffffff"
      />
      <Lightformer
        form="rect"
        intensity={1.2}
        position={[-5, 4, -1]}
        scale={[5, 5, 1]}
        rotation-y={-Math.PI / 2}
        color="#f5f0e8"
      />
      <Lightformer
        form="ring"
        intensity={0.8}
        position={[0, 6, 0]}
        scale={[8, 8, 1]}
        rotation-x={-Math.PI / 2}
        color="#f0f5ff"
      />
      <Lightformer
        form="rect"
        intensity={0.5}
        position={[0, -3, 3]}
        scale={[10, 4, 1]}
        rotation-x={Math.PI / 2}
        color="#e0e5ea"
      />
    </Environment>
  );
}

interface ImplantScene3DProps {
  scrollProgress: number;
}

export default function ImplantScene3D({ scrollProgress }: ImplantScene3DProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 6], fov: 32 }}
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      dpr={[1, 2]}
      style={{ background: 'transparent' }}
    >
      {/* Dark gray gradient background like reference */}
      <color attach="background" args={['#3a4148']} />
      
      {/* Gradient effect with fog */}
      <fog attach="fog" args={['#2a3038', 8, 18]} />
      
      <StudioLighting />
      
      <StudioEnvironment />
      
      <Float
        speed={0.8}
        rotationIntensity={0.03}
        floatIntensity={0.1}
        floatingRange={[-0.02, 0.02]}
      >
        <ImplantAssembly3D scrollProgress={scrollProgress} />
      </Float>
    </Canvas>
  );
}
