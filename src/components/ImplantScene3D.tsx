import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Titanium Implant (the screw that goes into the bone)
function TitaniumImplant({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Create thread geometry using lathe
  const threadGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 120;
    const height = 2.8;
    const baseRadius = 0.22;
    const tipRadius = 0.08;
    const threadDepth = 0.035;
    const threadCount = 14;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      const taperRadius = baseRadius - (baseRadius - tipRadius) * t;
      
      // Add thread profile
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadOffset = Math.sin(threadPhase) * threadDepth * (1 - t * 0.5);
      
      points.push(new THREE.Vector2(taperRadius + threadOffset, y));
    }

    return new THREE.LatheGeometry(points, 64);
  }, []);

  // Collar geometry
  const collarGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.25, 0.15),
      new THREE.Vector2(0.25, 0),
      new THREE.Vector2(0.22, 0),
    ];
    return new THREE.LatheGeometry(points, 64);
  }, []);

  // Internal hex connection
  const hexGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.12;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    
    const extrudeSettings = { depth: 0.2, bevelEnabled: false };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main threaded body */}
      <mesh geometry={threadGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#9ca3af"
          metalness={0.95}
          roughness={0.15}
          envMapIntensity={1.5}
        />
      </mesh>
      
      {/* Collar */}
      <mesh geometry={collarGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#d1d5db"
          metalness={0.98}
          roughness={0.08}
          envMapIntensity={2}
        />
      </mesh>
      
      {/* Internal hex connection (dark hole) */}
      <mesh geometry={hexGeometry} position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.8} />
      </mesh>
    </group>
  );
}

// Gold Abutment (connector piece)
function GoldAbutment({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  const abutmentGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.18, 0.8),
      new THREE.Vector2(0.2, 0.75),
      new THREE.Vector2(0.22, 0.65),
      new THREE.Vector2(0.24, 0.5),
      new THREE.Vector2(0.22, 0.35),
      new THREE.Vector2(0.16, 0.2),
      new THREE.Vector2(0.12, 0.1),
      new THREE.Vector2(0.1, 0),
    ];
    return new THREE.LatheGeometry(points, 64);
  }, []);

  const baseGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.1, 0),
      new THREE.Vector2(0.1, -0.3),
      new THREE.Vector2(0.08, -0.4),
    ];
    return new THREE.LatheGeometry(points, 64);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main abutment body */}
      <mesh geometry={abutmentGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.98}
          roughness={0.12}
          envMapIntensity={2.5}
        />
      </mesh>
      
      {/* Lower connection part */}
      <mesh geometry={baseGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#c9a227"
          metalness={0.95}
          roughness={0.15}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  );
}

// Tiny Screw
function TinyScrew({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  const screwHeadGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(0.06, 0.06, 0.05, 32);
  }, []);

  const screwBodyGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 40;
    const height = 0.6;
    const radius = 0.035;
    const threadDepth = 0.008;
    const threadCount = 12;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const threadOffset = Math.sin(threadPhase) * threadDepth;
      points.push(new THREE.Vector2(radius + threadOffset, y));
    }
    points.push(new THREE.Vector2(0.01, -height - 0.02));

    return new THREE.LatheGeometry(points, 32);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Screw head */}
      <mesh geometry={screwHeadGeometry} position={[0, 0.025, 0]} castShadow>
        <meshStandardMaterial
          color="#e5e7eb"
          metalness={0.98}
          roughness={0.05}
          envMapIntensity={2}
        />
      </mesh>
      
      {/* Hex socket */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 6]} />
        <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.8} />
      </mesh>
      
      {/* Threaded body */}
      <mesh geometry={screwBodyGeometry} castShadow>
        <meshStandardMaterial
          color="#d1d5db"
          metalness={0.95}
          roughness={0.1}
          envMapIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

// Porcelain Crown
function PorcelainCrown({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Realistic tooth shape using bezier curves
  const crownGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.05, 0), // bottom center opening
      new THREE.Vector2(0.18, 0.05),
      new THREE.Vector2(0.28, 0.15),
      new THREE.Vector2(0.32, 0.3),
      new THREE.Vector2(0.34, 0.45),
      new THREE.Vector2(0.33, 0.6),
      new THREE.Vector2(0.3, 0.75),
      new THREE.Vector2(0.25, 0.85),
      new THREE.Vector2(0.18, 0.92),
      new THREE.Vector2(0.1, 0.96),
      new THREE.Vector2(0, 0.98), // top center
    ];
    return new THREE.LatheGeometry(points, 64);
  }, []);

  // Inner cavity
  const innerGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.05, 0),
      new THREE.Vector2(0.14, 0.05),
      new THREE.Vector2(0.18, 0.2),
      new THREE.Vector2(0.16, 0.4),
      new THREE.Vector2(0.12, 0.5),
    ];
    return new THREE.LatheGeometry(points, 32);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Outer crown - translucent porcelain */}
      <mesh geometry={crownGeometry} castShadow receiveShadow>
        <MeshTransmissionMaterial
          color="#fefdfb"
          thickness={0.3}
          roughness={0.15}
          transmission={0.25}
          ior={1.5}
          chromaticAberration={0.02}
          anisotropy={0.1}
          distortion={0}
          distortionScale={0}
          temporalDistortion={0}
          backside={false}
        />
      </mesh>
      
      {/* Inner layer - more opaque dentin color */}
      <mesh geometry={innerGeometry} scale={0.95}>
        <meshStandardMaterial
          color="#f5f0e1"
          roughness={0.4}
          metalness={0}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

// Animated implant assembly
function ImplantAssembly3D({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Calculate positions based on scroll
  const implantY = 0;
  const abutmentY = scrollProgress < 0.35 ? 2 : 0.15 + (1 - Math.min(1, (scrollProgress - 0.1) / 0.25)) * 1.5;
  const screwY = scrollProgress < 0.65 ? 3 : 0.85 + (1 - Math.min(1, (scrollProgress - 0.35) / 0.3)) * 2;
  const crownY = scrollProgress < 0.95 ? 4 : 0.95 + (1 - Math.min(1, (scrollProgress - 0.65) / 0.3)) * 2.5;
  
  const crownRotation = scrollProgress < 0.65 ? -0.3 : -0.3 + Math.min(1, (scrollProgress - 0.65) / 0.3) * 0.3;

  // Gentle rotation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* Titanium Implant - always at base */}
      <TitaniumImplant position={[0, implantY, 0]} />
      
      {/* Gold Abutment */}
      <GoldAbutment position={[0, abutmentY, 0]} />
      
      {/* Tiny Screw */}
      <TinyScrew position={[0, screwY, 0]} />
      
      {/* Porcelain Crown */}
      <group position={[0, crownY, 0]} rotation={[crownRotation, 0, 0]}>
        <PorcelainCrown position={[0, 0, 0]} />
      </group>
    </group>
  );
}

// Reflective floor
function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <MeshReflectorMaterial
        blur={[300, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={50}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#050a12"
        metalness={0.5}
        mirror={0.5}
      />
    </mesh>
  );
}

// Studio lighting setup
function StudioLighting() {
  return (
    <>
      {/* Main key light */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />
      
      {/* Fill light */}
      <spotLight
        position={[-5, 5, -5]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#c5a059"
      />
      
      {/* Rim light */}
      <pointLight
        position={[0, 5, -8]}
        intensity={0.8}
        color="#6b7280"
      />
      
      {/* Ambient */}
      <ambientLight intensity={0.15} />
    </>
  );
}

interface ImplantScene3DProps {
  scrollProgress: number;
}

export default function ImplantScene3D({ scrollProgress }: ImplantScene3DProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1, 6], fov: 35 }}
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2
      }}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#050b14']} />
      
      <StudioLighting />
      
      <Environment preset="studio" />
      
      <Float
        speed={1.5}
        rotationIntensity={0.1}
        floatIntensity={0.3}
        floatingRange={[-0.05, 0.05]}
      >
        <ImplantAssembly3D scrollProgress={scrollProgress} />
      </Float>
      
      <ReflectiveFloor />
    </Canvas>
  );
}
