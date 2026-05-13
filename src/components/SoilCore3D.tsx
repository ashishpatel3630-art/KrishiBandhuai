import React, { useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Float, 
  MeshDistortMaterial, 
  Points, 
  PointMaterial, 
  ContactShadows,
  Environment
} from '@react-three/drei';
import * as THREE from 'three';

const Root = ({ color = "#6B4226", radius = 0.05, height = 3, opacity = 1 }) => {
  const points = useMemo(() => {
    const p = [];
    const segments = 15;
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        p.push(new THREE.Vector3(
            Math.sin(t * 5 + Math.random()) * 0.2,
            -t * height,
            Math.cos(t * 3 + Math.random()) * 0.2
        ));
    }
    return new THREE.CatmullRomCurve3(p);
  }, [height]);

  return (
    <mesh>
      <tubeGeometry args={[points, 64, radius, 12, false]} />
      <meshStandardMaterial 
        color={color} 
        roughness={0.9} 
        metalness={0.1} 
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
};

const NutrientFlow = ({ count = 30, color = "#FFEB3B", speed = 0.3, isIrrigating = false }: any) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        p[i * 3] = (Math.random() - 0.5) * 1.5;
        p[i * 3 + 1] = (Math.random() - 0.5) * 3.5;
        p[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
        const positions = ref.current.geometry.attributes.position.array as Float32Array;
        const time = state.clock.getElapsedTime();
        for (let i = 0; i < count; i++) {
            // Swaying motion
            positions[i * 3] += Math.sin(time + i) * 0.005;
            positions[i * 3 + 2] += Math.cos(time + i) * 0.005;
            
            // Downward flow
            const currentSpeed = isIrrigating ? speed * 5 : speed;
            positions[i * 3 + 1] -= 0.015 * currentSpeed;
            if (positions[i * 3 + 1] < -1.8) positions[i * 3 + 1] = 1.8;
            
            // Constrain to cylinder
            const dist = Math.sqrt(positions[i * 3] ** 2 + positions[i * 3 + 2] ** 2);
            if (dist > 0.8) {
                positions[i * 3] *= 0.9;
                positions[i * 3 + 2] *= 0.9;
            }
        }
        ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial
        transparent
        color={color}
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.6}
      />
    </Points>
  );
};

const SoilCore = ({ isIrrigating, moisture }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const rootGroupRef = useRef<THREE.Group>(null);
  const scanLineRef = useRef<THREE.Mesh>(null);
  const mat1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const mat2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const mat3Ref = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (rootGroupRef.current) {
        rootGroupRef.current.rotation.y = Math.sin(time * 0.1) * 0.1;
    }
    if (meshRef.current) {
        meshRef.current.rotation.y += 0.001;
    }
    if (scanLineRef.current) {
        scanLineRef.current.position.y = Math.sin(time * 0.5) * 2;
    }
    
    // Smoothly transition soil colors based on moisture
    const targetDarkness = Math.min((moisture - 20) / 60, 1);
    if (mat1Ref.current) {
      mat1Ref.current.color.lerp(new THREE.Color().setHSL(0.08, 0.5, 0.1 - targetDarkness * 0.05), 0.05);
    }
    if (mat2Ref.current) {
      mat2Ref.current.color.lerp(new THREE.Color().setHSL(0.08, 0.4, 0.2 - targetDarkness * 0.1), 0.05);
    }
    if (mat3Ref.current) {
      mat3Ref.current.color.lerp(new THREE.Color().setHSL(0.08, 0.3, 0.3 - targetDarkness * 0.15), 0.05);
    }
  });

  // Layered Soil Material with Gradient
  const soilMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#5d4037",
      roughness: 0.7,
      metalness: 0.1,
    });
  }, []);

  return (
    <group>
      {/* Outer Glow / Atmospheric Layer */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 4.2, 32]} />
        <meshStandardMaterial 
            color="#10b981" 
            transparent 
            opacity={0.05} 
            side={THREE.BackSide}
        />
      </mesh>

      {/* Main Soil Core with Layered Texturing */}
      <mesh ref={meshRef} position={[0, 0, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1, 1, 4, 32, 1, true]} />
        <meshStandardMaterial 
            color="#3d2b1f"
            roughness={0.6}
            side={THREE.DoubleSide}
        />
        
        {/* Soil Texture Layers - Simulated with smaller offset cylinders */}
        <mesh scale={[0.99, 0.25, 0.99]} position={[0, 1.5, 0]}>
            <cylinderGeometry args={[1, 1, 1, 32]} />
            <meshStandardMaterial ref={mat1Ref} color="#2d1b0f" roughness={1} />
        </mesh>
        <mesh scale={[0.98, 0.5, 0.98]} position={[0, 0, 0]}>
            <cylinderGeometry args={[1, 1, 1, 32]} />
            <meshStandardMaterial ref={mat2Ref} color="#5d4037" roughness={1} />
        </mesh>
        <mesh scale={[0.97, 0.25, 0.97]} position={[0, -1.5, 0]}>
            <cylinderGeometry args={[1, 1, 1, 32]} />
            <meshStandardMaterial ref={mat3Ref} color="#8d6e63" roughness={1} />
        </mesh>
      </mesh>

      {/* Surface Grass/Dirt Mix */}
      <group position={[0, 2.01, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[1.1, 32]} />
            <meshStandardMaterial color="#2d6a4f" roughness={0.6} />
          </mesh>
          {/* Detailed Grass Blades */}
          {Array.from({ length: 40 }).map((_, i) => (
              <mesh 
                key={i} 
                position={[
                    Math.cos(i) * (0.4 + Math.random() * 0.6),
                    0.05,
                    Math.sin(i * 0.5) * (0.4 + Math.random() * 0.6)
                ]}
                rotation={[Math.random() * 0.3, Math.random() * Math.PI, Math.random() * 0.3]}
              >
                  <coneGeometry args={[0.015, 0.3, 3]} />
                  <meshStandardMaterial color={i % 2 === 0 ? "#40916c" : "#52b788"} />
              </mesh>
          ))}
      </group>

      {/* Realistic Roots */}
      <group position={[0, 2, 0]} ref={rootGroupRef}>
        <Root height={3.5} radius={0.03} color="#ac8976" opacity={0.9} />
        <Root height={2.8} radius={0.02} color="#d7ccc8" opacity={0.7} />
        <Root height={3.2} radius={0.015} color="#8d6e63" opacity={0.8} />
        
        {/* Branching roots */}
        <group rotation={[0, Math.PI / 1.5, 0]}>
            <Root height={2.5} radius={0.02} color="#795548" />
        </group>
        <group rotation={[0, -Math.PI / 2.5, 0]}>
            <Root height={3.0} radius={0.01} color="#ac8976" />
        </group>
      </group>

      {/* AI Scanning Beam */}
      <mesh ref={scanLineRef} position={[0, 0, 0]}>
        <ringGeometry args={[1.05, 1.15, 32]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.8} side={THREE.DoubleSide} />
        <pointLight color="#10b981" intensity={1} distance={3} />
      </mesh>

      {/* Scanning Light Plane */}
      <mesh ref={scanLineRef} position={[0, 0, 0]} rotation={[Math.PI/2, 0, 0]}>
        <circleGeometry args={[1.05, 32]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.2} />
      </mesh>

      {/* Particles inside Soil (Organic Matter) */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh 
          key={`rock-${i}`}
          position={[
            (Math.random() - 0.5) * 1.5,
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 1.5
          ]}
          rotation={[Math.random(), Math.random(), Math.random()]}
        >
          <tetrahedronGeometry args={[Math.random() * 0.1]} />
          <meshStandardMaterial color="#6d4c41" roughness={0.5} />
        </mesh>
      ))}

      {/* Dynamic Nutrients & Moisture */}
      <NutrientFlow count={isIrrigating ? 200 : 80} color="#60a5fa" speed={isIrrigating ? 0.6 : 0.2} isIrrigating={isIrrigating} /> {/* Moisture */}
      <NutrientFlow count={50} color="#fbbf24" speed={0.4} /> {/* Nitrates */}
      <NutrientFlow count={30} color="#4ade80" speed={0.15} /> {/* Organic Matter */}
    </group>

  );
};

export default function SoilCore3D({ isIrrigating = false, moisture = 22 }: any) {
  return (
    <div className="w-full h-[450px] bg-[#051109] rounded-[3rem] overflow-hidden relative shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] border border-white/10 group">
        {/* Cinematic Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-black pointer-events-none" />
        
        {/* CSS Digital Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

        {/* Scanning Line UI Effect */}
        <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-px bg-emerald-500/30 blur-sm z-20 pointer-events-none"
        />

        {/* UI Overlay: Top Left */}
        <div className="absolute top-10 left-10 z-10 space-y-3">
            <div className="flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </div>
                <h4 className="text-white font-black uppercase tracking-[0.4em] text-[11px] drop-shadow-lg">
                    Soil Biome Scanner v4.0
                </h4>
            </div>
            <div className="space-y-1">
                <p className="text-[28px] font-black text-white italic tracking-tighter drop-shadow-2xl">मिट्टी की स्थिति</p>
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-[10px] uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 w-fit">
                    <span className="animate-pulse text-emerald-500">●</span> Live Sensor Data
                </div>
            </div>
        </div>

        {/* UI Overlay: Bottom Left (Live Data) */}
        <div className="absolute bottom-10 left-10 z-10 hidden md:block">
            <div className="bg-black/60 backdrop-blur-2xl p-5 rounded-3xl border border-white/10 space-y-4 shadow-2xl min-w-[200px]">
                <div className="flex items-center justify-between gap-8">
                    <span className="text-[10px] font-black text-emerald-500/80 uppercase tracking-wider">Ph Level</span>
                    <span className="text-sm font-black text-white">6.8 <span className="text-[10px] text-emerald-400 font-bold">Optimal</span></span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                        animate={{ width: ['60%', '70%', '65%'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]" 
                    />
                </div>
                <div className="flex items-center justify-between gap-8">
                    <span className="text-[10px] font-black text-emerald-500/80 uppercase tracking-wider">Nitrogen</span>
                    <span className="text-sm font-black text-white">Low Rec.</span>
                </div>
            </div>
        </div>

        {/* UI Overlay: Right (Legend) */}
        <div className="absolute bottom-10 right-10 z-10 grid grid-cols-1 gap-4 p-6 bg-black/60 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl min-w-[180px]">
            {[
                { label: 'Moisture', color: '#60a5fa', val: `${moisture}%`, desc: 'Deep Layer' },
                { label: 'Nutrients', color: '#facc15', val: 'High', desc: 'Analysis' },
                { label: 'Life', color: '#4ade80', val: 'Active', desc: 'S-712' }
            ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-6 border-b border-white/5 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 15px ${item.color}` }} />
                        <div className="flex flex-col">
                            <span className="text-[11px] font-black text-white uppercase tracking-wider">{item.label}</span>
                            <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">{item.desc}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-black text-white block">{item.val}</span>
                    </div>
                </div>
            ))}
        </div>

        <Canvas shadows dpr={[1, 2]} camera={{ position: [6, 4, 6], fov: 35 }}>
            <PerspectiveCamera makeDefault position={[6, 4, 6]} fov={35} />
            
            <ambientLight intensity={1} />
            <spotLight 
                position={[10, 15, 10]} 
                angle={0.2} 
                penumbra={1} 
                intensity={4} 
                castShadow 
                shadow-mapSize={[1024, 1024]}
            />
            <pointLight position={[-10, 5, -10]} color="#8B4513" intensity={2} />
            
            <Environment preset="night" />

            <Float 
                speed={1.5} 
                rotationIntensity={0.1} 
                floatIntensity={0.2}
                floatingRange={[0, 0.1]}
            >
                <SoilCore isIrrigating={isIrrigating} moisture={moisture} />
                <ContactShadows 
                    position={[0, -2.1, 0]} 
                    opacity={0.6} 
                    scale={12} 
                    blur={2} 
                    far={4} 
                />
            </Float>

            <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                autoRotate 
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 1.6} 
                minPolarAngle={Math.PI / 4}
            />
        </Canvas>

        {/* Glossy Reflection Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-transparent mix-blend-overlay opacity-50" />
    </div>
  );
}
