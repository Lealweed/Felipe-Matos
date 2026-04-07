import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, MeshReflectorMaterial, ContactShadows, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Titanium Implant (the screw that goes into the bone) - Ultra Realistic
function TitaniumImplant({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Create ultra-detailed thread geometry using lathe with micro-roughness
  const threadGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 200; // Higher resolution
    const height = 2.8;
    const baseRadius = 0.22;
    const tipRadius = 0.06;
    const threadDepth = 0.04;
    const threadCount = 16;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      
      // More realistic taper curve
      const taperFactor = Math.pow(t, 0.85);
      const taperRadius = baseRadius - (baseRadius - tipRadius) * taperFactor;
      
      // V-thread profile (more realistic than sine)
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const sawtoothWave = Math.abs((threadPhase / Math.PI) % 2 - 1) * 2 - 1;
      const threadOffset = sawtoothWave * threadDepth * (1 - t * 0.6);
      
      // Add micro surface variation for realism
      const microVariation = (Math.sin(t * 150) * 0.002 + Math.sin(t * 89) * 0.001) * (1 - t);
      
      points.push(new THREE.Vector2(taperRadius + threadOffset + microVariation, y));
    }

    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Machined collar with precision finish
  const collarGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.26, 0.18),
      new THREE.Vector2(0.265, 0.16),
      new THREE.Vector2(0.265, 0.04),
      new THREE.Vector2(0.26, 0.02),
      new THREE.Vector2(0.24, 0.01),
      new THREE.Vector2(0.22, 0),
    ];
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Internal hex connection with chamfer
  const hexGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.13;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    
    const extrudeSettings = { depth: 0.25, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.01, bevelSegments: 3 };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  // Platform anti-rotation grooves
  const platformGrooves = useMemo(() => {
    const grooves: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const geo = new THREE.BoxGeometry(0.02, 0.08, 0.04);
      geo.translate(Math.cos(angle) * 0.2, 0.22, Math.sin(angle) * 0.2);
      geo.rotateY(angle);
      grooves.push(geo);
    }
    return grooves;
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main threaded body - Grade 5 Titanium (Ti-6Al-4V) */}
      <mesh geometry={threadGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#8b9299"
          metalness={1}
          roughness={0.25}
          envMapIntensity={2}
          clearcoat={0.1}
          clearcoatRoughness={0.4}
          reflectivity={0.9}
        />
      </mesh>
      
      {/* Polished machined collar */}
      <mesh geometry={collarGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#c4ccd4"
          metalness={1}
          roughness={0.08}
          envMapIntensity={3}
          clearcoat={0.3}
          clearcoatRoughness={0.15}
          reflectivity={1}
        />
      </mesh>
      
      {/* Platform grooves for anti-rotation */}
      {platformGrooves.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshPhysicalMaterial
            color="#5a6066"
            metalness={0.9}
            roughness={0.5}
          />
        </mesh>
      ))}
      
      {/* Internal hex connection (dark machined surface) */}
      <mesh geometry={hexGeometry} position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial 
          color="#1a1f24" 
          metalness={0.7} 
          roughness={0.6}
          envMapIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

// Gold/Titanium Abutment (connector piece) - Premium UCLA Style
function GoldAbutment({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Anatomically shaped preparation with emergence profile
  const abutmentGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 80;
    
    // Create smooth emergence profile curve
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * 0.9;
      
      // Custom profile: narrow at base, expands for emergence, then tapers for margin
      let radius;
      if (t < 0.15) {
        // Connection part (narrow)
        radius = 0.1 + t * 0.4;
      } else if (t < 0.5) {
        // Emergence profile (gradual expansion)
        const localT = (t - 0.15) / 0.35;
        radius = 0.16 + Math.sin(localT * Math.PI * 0.5) * 0.1;
      } else if (t < 0.85) {
        // Body (slight taper)
        const localT = (t - 0.5) / 0.35;
        radius = 0.26 - localT * 0.04;
      } else {
        // Chamfer for margin
        const localT = (t - 0.85) / 0.15;
        radius = 0.22 - localT * 0.04;
      }
      
      points.push(new THREE.Vector2(radius, y));
    }
    
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Precise hex base connection
  const baseGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.1, 0),
      new THREE.Vector2(0.11, -0.02),
      new THREE.Vector2(0.11, -0.32),
      new THREE.Vector2(0.1, -0.35),
      new THREE.Vector2(0.08, -0.42),
    ];
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Hex connection feature
  const hexFeature = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.08;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.15, bevelEnabled: false });
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main abutment body - High Noble Gold Alloy */}
      <mesh geometry={abutmentGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#e8c547"
          metalness={1}
          roughness={0.18}
          envMapIntensity={3}
          clearcoat={0.2}
          clearcoatRoughness={0.3}
          reflectivity={1}
          sheen={0.3}
          sheenRoughness={0.25}
          sheenColor="#ffd700"
        />
      </mesh>
      
      {/* Lower connection part - machined finish */}
      <mesh geometry={baseGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#c4a832"
          metalness={1}
          roughness={0.12}
          envMapIntensity={2.5}
          clearcoat={0.15}
        />
      </mesh>

      {/* Hex feature for anti-rotation */}
      <mesh geometry={hexFeature} position={[0, -0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#b8982c"
          metalness={1}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// Prosthetic Retention Screw - Precision Machined
function TinyScrew({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Dome head with precision finish
  const screwHeadGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 30;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * 0.4; // Partial dome
      const radius = Math.sin(angle) * 0.065;
      const y = Math.cos(angle) * 0.04;
      points.push(new THREE.Vector2(radius, y));
    }
    points.push(new THREE.Vector2(0.065, -0.01));
    
    return new THREE.LatheGeometry(points, 48);
  }, []);

  // Ultra-fine thread geometry
  const screwBodyGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 100;
    const height = 0.65;
    const radius = 0.032;
    const threadDepth = 0.006;
    const threadCount = 20;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      
      // Sharp V-thread profile
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const vThread = Math.abs((threadPhase / Math.PI) - 1);
      const threadOffset = vThread * threadDepth * (1 - t * 0.3);
      
      points.push(new THREE.Vector2(radius + threadOffset, y));
    }
    // Sharp point
    points.push(new THREE.Vector2(0.008, -height - 0.015));
    points.push(new THREE.Vector2(0, -height - 0.02));

    return new THREE.LatheGeometry(points, 48);
  }, []);

  // Hex socket recess
  const hexSocket = useMemo(() => {
    const shape = new THREE.Shape();
    const hexRadius = 0.028;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * hexRadius;
      const z = Math.sin(angle) * hexRadius;
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false });
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Dome screw head - mirror polished titanium */}
      <mesh geometry={screwHeadGeometry} position={[0, 0.01, 0]} castShadow>
        <meshPhysicalMaterial
          color="#e8ecf0"
          metalness={1}
          roughness={0.03}
          envMapIntensity={4}
          clearcoat={0.8}
          clearcoatRoughness={0.05}
          reflectivity={1}
        />
      </mesh>
      
      {/* Hex socket (dark interior) */}
      <mesh geometry={hexSocket} position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial 
          color="#0f1419" 
          metalness={0.6} 
          roughness={0.7}
        />
      </mesh>
      
      {/* Threaded body - matte finish titanium */}
      <mesh geometry={screwBodyGeometry} castShadow>
        <meshPhysicalMaterial
          color="#d5dce3"
          metalness={1}
          roughness={0.15}
          envMapIntensity={2}
          clearcoat={0.05}
        />
      </mesh>
    </group>
  );
}

// Porcelain Crown - Multilayer Zirconia with Natural Translucency
function PorcelainCrown({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Anatomically accurate premolar crown shape
  const crownGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 60;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * 1.05;
      
      let radius;
      if (t < 0.08) {
        // Margin area (precise fit)
        radius = 0.18 + t * 0.8;
      } else if (t < 0.35) {
        // Cervical area (emergence)
        const localT = (t - 0.08) / 0.27;
        radius = 0.244 + Math.sin(localT * Math.PI * 0.5) * 0.09;
      } else if (t < 0.7) {
        // Body (widest part with anatomical bulge)
        const localT = (t - 0.35) / 0.35;
        const bulge = Math.sin(localT * Math.PI) * 0.02;
        radius = 0.334 + bulge - localT * 0.01;
      } else if (t < 0.9) {
        // Cusp transition
        const localT = (t - 0.7) / 0.2;
        radius = 0.32 - localT * 0.1;
      } else {
        // Cusp tip (rounded)
        const localT = (t - 0.9) / 0.1;
        radius = 0.22 * Math.cos(localT * Math.PI * 0.5);
      }
      
      // Add subtle surface texture
      const texture = Math.sin(t * 40) * 0.003 + Math.sin(t * 67) * 0.002;
      
      points.push(new THREE.Vector2(Math.max(0, radius + texture), y));
    }
    
    return new THREE.LatheGeometry(points, 96);
  }, []);

  // Dentin core layer
  const dentinGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 40;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * 0.85 + 0.05;
      
      let radius;
      if (t < 0.1) {
        radius = 0.05 + t * 1.3;
      } else if (t < 0.7) {
        const localT = (t - 0.1) / 0.6;
        radius = 0.18 + Math.sin(localT * Math.PI * 0.6) * 0.08;
      } else {
        const localT = (t - 0.7) / 0.3;
        radius = 0.24 - localT * 0.15;
      }
      
      points.push(new THREE.Vector2(Math.max(0, radius), y));
    }
    
    return new THREE.LatheGeometry(points, 64);
  }, []);

  // Inner cavity for abutment fit
  const cavityGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.05, 0),
      new THREE.Vector2(0.16, 0.02),
      new THREE.Vector2(0.2, 0.08),
      new THREE.Vector2(0.21, 0.25),
      new THREE.Vector2(0.19, 0.4),
      new THREE.Vector2(0.15, 0.5),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Outer enamel layer - High translucency zirconia */}
      <mesh geometry={crownGeometry} castShadow receiveShadow>
        <MeshTransmissionMaterial
          color="#faf8f5"
          thickness={0.5}
          roughness={0.12}
          transmission={0.35}
          ior={1.52}
          chromaticAberration={0.01}
          anisotropy={0.05}
          distortion={0}
          distortionScale={0}
          temporalDistortion={0}
          backside={false}
          attenuationDistance={0.8}
          attenuationColor="#f5ebe0"
        />
      </mesh>
      
      {/* Dentin layer - warmer, more opaque */}
      <mesh geometry={dentinGeometry}>
        <meshPhysicalMaterial
          color="#f0e6d3"
          roughness={0.35}
          metalness={0}
          transparent
          opacity={0.85}
          transmission={0.1}
          thickness={0.3}
          envMapIntensity={0.5}
        />
      </mesh>
      
      {/* Inner cavity - cement space */}
      <mesh geometry={cavityGeometry}>
        <meshStandardMaterial
          color="#e8dfd0"
          roughness={0.6}
          metalness={0}
          side={THREE.BackSide}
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

// Premium Reflective Surface
function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]} receiveShadow>
      <planeGeometry args={[25, 25]} />
      <MeshReflectorMaterial
        blur={[400, 200]}
        resolution={2048}
        mixBlur={1}
        mixStrength={80}
        roughness={0.95}
        depthScale={1.5}
        minDepthThreshold={0.3}
        maxDepthThreshold={1.5}
        color="#030508"
        metalness={0.6}
        mirror={0.7}
      />
    </mesh>
  );
}

// Professional Dental Photography Lighting
function StudioLighting() {
  return (
    <>
      {/* Main key light - soft box simulation */}
      <spotLight
        position={[4, 10, 6]}
        angle={0.35}
        penumbra={1}
        intensity={3}
        color="#fff8f0"
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-bias={-0.00005}
        shadow-radius={8}
      />
      
      {/* Secondary key - opposite side */}
      <spotLight
        position={[-4, 8, 4]}
        angle={0.4}
        penumbra={1}
        intensity={1.5}
        color="#f5f0ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      {/* Fill light - warm tone for gold */}
      <spotLight
        position={[-6, 4, -4]}
        angle={0.6}
        penumbra={1}
        intensity={1.2}
        color="#ffd89e"
      />
      
      {/* Rim/hair light - defines edges */}
      <spotLight
        position={[0, 6, -10]}
        angle={0.3}
        penumbra={0.8}
        intensity={2}
        color="#e0e8f0"
      />
      
      {/* Bottom fill - subtle uplighting */}
      <pointLight
        position={[0, -2, 3]}
        intensity={0.3}
        color="#b8d4f0"
      />
      
      {/* Ambient - very subtle */}
      <ambientLight intensity={0.08} color="#e8f0ff" />
    </>
  );
}

// Custom Environment with Lightformers for studio look
function StudioEnvironment() {
  return (
    <Environment resolution={512}>
      {/* Main soft box */}
      <Lightformer
        form="rect"
        intensity={2}
        position={[5, 5, -3]}
        scale={[5, 5, 1]}
        rotation-y={Math.PI / 2}
        color="#ffffff"
      />
      {/* Secondary soft box */}
      <Lightformer
        form="rect"
        intensity={1.5}
        position={[-5, 3, -2]}
        scale={[4, 4, 1]}
        rotation-y={-Math.PI / 2}
        color="#fff5e6"
      />
      {/* Top light */}
      <Lightformer
        form="ring"
        intensity={1}
        position={[0, 8, 0]}
        scale={[8, 8, 1]}
        rotation-x={-Math.PI / 2}
        color="#f0f5ff"
      />
      {/* Back rim */}
      <Lightformer
        form="rect"
        intensity={0.8}
        position={[0, 2, -8]}
        scale={[10, 3, 1]}
        color="#d0e0f0"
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
      shadows="soft"
      camera={{ position: [0, 0.5, 5.5], fov: 32 }}
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
        powerPreference: "high-performance",
      }}
      dpr={[1, 2]}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#020406']} />
      
      <StudioLighting />
      
      <StudioEnvironment />
      
      <Float
        speed={1.2}
        rotationIntensity={0.08}
        floatIntensity={0.2}
        floatingRange={[-0.03, 0.03]}
      >
        <ImplantAssembly3D scrollProgress={scrollProgress} />
      </Float>
      
      {/* Contact shadows for grounding */}
      <ContactShadows
        position={[0, -3.48, 0]}
        opacity={0.6}
        scale={12}
        blur={2.5}
        far={4}
        color="#000510"
      />
      
      <ReflectiveFloor />
    </Canvas>
  );
}
