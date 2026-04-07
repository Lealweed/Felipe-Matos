import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Html, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Titanium Implant - Blue-tinted metallic finish like reference image
function TitaniumImplant({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Create detailed thread geometry
  const threadGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 180;
    const height = 2.4;
    const baseRadius = 0.2;
    const tipRadius = 0.05;
    const threadDepth = 0.035;
    const threadCount = 14;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = -t * height;
      
      const taperFactor = Math.pow(t, 0.9);
      const taperRadius = baseRadius - (baseRadius - tipRadius) * taperFactor;
      
      // Sharp V-thread profile
      const threadPhase = (t * threadCount * Math.PI * 2) % (Math.PI * 2);
      const sawtoothWave = Math.abs((threadPhase / Math.PI) % 2 - 1) * 2 - 1;
      const threadOffset = sawtoothWave * threadDepth * (1 - t * 0.5);
      
      points.push(new THREE.Vector2(taperRadius + threadOffset, y));
    }

    return new THREE.LatheGeometry(points, 72);
  }, []);

  // Collar/Platform
  const collarGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.24, 0.12),
      new THREE.Vector2(0.24, 0.02),
      new THREE.Vector2(0.2, 0),
    ];
    return new THREE.LatheGeometry(points, 72);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main threaded body - Titanium with blue ambient reflection */}
      <mesh geometry={threadGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#7a8595"
          metalness={1}
          roughness={0.2}
          envMapIntensity={2.5}
          clearcoat={0.2}
          clearcoatRoughness={0.3}
        />
      </mesh>
      
      {/* Polished collar */}
      <mesh geometry={collarGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#8a9aaa"
          metalness={1}
          roughness={0.1}
          envMapIntensity={3}
          clearcoat={0.4}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}

// Dark Metallic Abutment (like in the reference image)
function MetallicAbutment({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Simple cylindrical abutment like reference
  const abutmentGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.18, 0.5),
      new THREE.Vector2(0.2, 0.45),
      new THREE.Vector2(0.22, 0.35),
      new THREE.Vector2(0.22, 0.15),
      new THREE.Vector2(0.18, 0.05),
      new THREE.Vector2(0.14, 0),
    ];
    return new THREE.LatheGeometry(points, 72);
  }, []);

  // Lower connection
  const baseGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.14, 0),
      new THREE.Vector2(0.14, -0.2),
      new THREE.Vector2(0.1, -0.3),
    ];
    return new THREE.LatheGeometry(points, 72);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Main body - Dark chrome/titanium */}
      <mesh geometry={abutmentGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#3a4555"
          metalness={1}
          roughness={0.15}
          envMapIntensity={3}
          clearcoat={0.5}
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Lower part */}
      <mesh geometry={baseGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#2a3545"
          metalness={1}
          roughness={0.2}
          envMapIntensity={2.5}
        />
      </mesh>
    </group>
  );
}

// Porcelain Crown - White glossy ceramic like reference
function PorcelainCrown({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  // Realistic molar crown shape
  const crownGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 50;
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = t * 1.1;
      
      let radius;
      if (t < 0.1) {
        // Base margin
        radius = 0.2 + t * 1.2;
      } else if (t < 0.4) {
        // Cervical bulge
        const localT = (t - 0.1) / 0.3;
        radius = 0.32 + Math.sin(localT * Math.PI * 0.5) * 0.08;
      } else if (t < 0.7) {
        // Body
        const localT = (t - 0.4) / 0.3;
        radius = 0.4 - localT * 0.05;
      } else if (t < 0.9) {
        // Cusp area
        const localT = (t - 0.7) / 0.2;
        radius = 0.35 - localT * 0.1;
      } else {
        // Top rounded
        const localT = (t - 0.9) / 0.1;
        radius = 0.25 * Math.cos(localT * Math.PI * 0.5);
      }
      
      points.push(new THREE.Vector2(Math.max(0, radius), y));
    }
    
    return new THREE.LatheGeometry(points, 72);
  }, []);

  return (
    <group ref={meshRef} position={position}>
      {/* Outer enamel - High gloss white ceramic */}
      <mesh geometry={crownGeometry} castShadow receiveShadow>
        <MeshTransmissionMaterial
          color="#f8f6f2"
          thickness={0.6}
          roughness={0.08}
          transmission={0.3}
          ior={1.5}
          chromaticAberration={0.015}
          anisotropy={0.1}
          distortion={0}
          distortionScale={0}
          temporalDistortion={0}
          backside={false}
          attenuationDistance={1}
          attenuationColor="#f0e8e0"
        />
      </mesh>
    </group>
  );
}

// Annotation Circle Component
function AnnotationCircle({ 
  position, 
  label, 
  side = 'right' 
}: { 
  position: [number, number, number]; 
  label: string; 
  side?: 'left' | 'right';
}) {
  return (
    <group position={position}>
      {/* Animated ring */}
      <mesh rotation={[0, 0, 0]}>
        <ringGeometry args={[0.12, 0.15, 32]} />
        <meshBasicMaterial color="#4da8da" transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* Center dot */}
      <mesh>
        <circleGeometry args={[0.03, 16]} />
        <meshBasicMaterial color="#4da8da" />
      </mesh>
      {/* Label */}
      <Html
        position={[side === 'right' ? 0.8 : -0.8, 0, 0]}
        center
        style={{
          color: 'white',
          fontSize: '12px',
          fontWeight: '400',
          whiteSpace: 'nowrap',
          textShadow: '0 2px 8px rgba(0,0,0,0.5)',
          letterSpacing: '0.5px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {label}
      </Html>
    </group>
  );
}

// Grid background
function GridBackground() {
  const gridRef = useRef<THREE.Group>(null);
  
  const gridLines = useMemo(() => {
    const lines: JSX.Element[] = [];
    const spacing = 0.8;
    const count = 15;
    const halfSize = (count * spacing) / 2;
    
    // Vertical lines
    for (let i = 0; i <= count; i++) {
      const x = i * spacing - halfSize;
      lines.push(
        <line key={`v-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([x, -halfSize, -2, x, halfSize, -2])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1a3a5c" transparent opacity={0.4} />
        </line>
      );
    }
    
    // Horizontal lines
    for (let i = 0; i <= count; i++) {
      const y = i * spacing - halfSize;
      lines.push(
        <line key={`h-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([-halfSize, y, -2, halfSize, y, -2])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1a3a5c" transparent opacity={0.4} />
        </line>
      );
    }
    
    return lines;
  }, []);

  return <group ref={gridRef}>{gridLines}</group>;
}

// Assembled implant with tilt like reference image
function ImplantAssembly3D({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Calculate positions based on scroll
  const implantY = 0;
  const abutmentY = scrollProgress < 0.35 ? 2 : 0.1 + (1 - Math.min(1, (scrollProgress - 0.1) / 0.25)) * 1.5;
  const crownY = scrollProgress < 0.65 ? 3.5 : 0.55 + (1 - Math.min(1, (scrollProgress - 0.35) / 0.3)) * 2.5;
  
  const isAssembled = scrollProgress > 0.9;

  // Subtle continuous rotation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.15, -0.2, 0.1]} position={[0.3, -0.8, 0]} scale={1.3}>
      {/* Titanium Implant */}
      <TitaniumImplant position={[0, implantY, 0]} />
      
      {/* Metallic Abutment */}
      <MetallicAbutment position={[0, abutmentY, 0]} />
      
      {/* Porcelain Crown */}
      <PorcelainCrown position={[0, crownY, 0]} />
      
      {/* Annotation circles - only show when assembled */}
      {isAssembled && (
        <>
          <AnnotationCircle 
            position={[-0.5, 1.3, 0.3]} 
            label="Tecnologia de Impressão 3D" 
            side="left" 
          />
          <AnnotationCircle 
            position={[0.45, 1.5, 0.2]} 
            label="Superfície Multinível" 
            side="right" 
          />
          <AnnotationCircle 
            position={[0, -1.2, 0.25]} 
            label="Materiais Hipoalergênicos" 
            side="right" 
          />
        </>
      )}
    </group>
  );
}

// Blue Studio Lighting
function BlueLighting() {
  return (
    <>
      {/* Main key light - cool white */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.4}
        penumbra={1}
        intensity={2.5}
        color="#e8f0ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      {/* Blue rim light from behind */}
      <spotLight
        position={[-3, 4, -5]}
        angle={0.5}
        penumbra={1}
        intensity={3}
        color="#4080ff"
      />
      
      {/* Blue side light */}
      <pointLight
        position={[4, 0, 3]}
        intensity={1}
        color="#6090ff"
      />
      
      {/* Bottom blue fill */}
      <pointLight
        position={[0, -3, 2]}
        intensity={0.8}
        color="#3070d0"
      />
      
      {/* Ambient - blue tinted */}
      <ambientLight intensity={0.15} color="#4060a0" />
    </>
  );
}

// Custom Blue Environment
function BlueEnvironment() {
  return (
    <Environment resolution={256}>
      {/* Blue soft boxes */}
      <Lightformer
        form="rect"
        intensity={1.5}
        position={[5, 5, -3]}
        scale={[6, 6, 1]}
        rotation-y={Math.PI / 2}
        color="#80a0ff"
      />
      <Lightformer
        form="rect"
        intensity={2}
        position={[-5, 3, -2]}
        scale={[5, 5, 1]}
        rotation-y={-Math.PI / 2}
        color="#4080ff"
      />
      <Lightformer
        form="ring"
        intensity={1.2}
        position={[0, 6, 0]}
        scale={[8, 8, 1]}
        rotation-x={-Math.PI / 2}
        color="#6090ff"
      />
      {/* Bottom glow */}
      <Lightformer
        form="rect"
        intensity={0.8}
        position={[0, -4, 2]}
        scale={[12, 4, 1]}
        rotation-x={Math.PI / 2}
        color="#2050a0"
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
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 2]}
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d2040 50%, #1a3560 100%)' }}
    >
      {/* Dark blue gradient background */}
      <color attach="background" args={['#0a1628']} />
      
      {/* Grid lines in background */}
      <GridBackground />
      
      <BlueLighting />
      
      <BlueEnvironment />
      
      <Float
        speed={1}
        rotationIntensity={0.05}
        floatIntensity={0.15}
        floatingRange={[-0.02, 0.02]}
      >
        <ImplantAssembly3D scrollProgress={scrollProgress} />
      </Float>
    </Canvas>
  );
}
