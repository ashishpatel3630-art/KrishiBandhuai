import React, { useRef, useMemo, useLayoutEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, Cloud, Environment, ContactShadows, Float, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const Sun = () => {
    return (
        <group position={[0, 60, -250]}>
            <mesh>
                <sphereGeometry args={[15, 64, 64]} />
                <meshBasicMaterial color="#fff6e6" />
            </mesh>
            <pointLight intensity={10} distance={2000} color="#ffcc33" />
            {/* Sun Glow layers */}
            <mesh scale={1.8}>
                <sphereGeometry args={[20, 32, 32]} />
                <meshBasicMaterial color="#ffcc33" transparent opacity={0.2} />
            </mesh>
            <mesh scale={3.5}>
                <sphereGeometry args={[30, 32, 32]} />
                <meshBasicMaterial color="#ff9900" transparent opacity={0.1} />
            </mesh>
            <mesh scale={6}>
                <sphereGeometry args={[40, 32, 32]} />
                <meshBasicMaterial color="#ff6600" transparent opacity={0.03} />
            </mesh>
        </group>
    );
};

const Mountains = () => {
  const points = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      position: [(i - 12) * 50 + (Math.random() - 0.5) * 20, -10, -250 - Math.random() * 100],
      scale: [30 + Math.random() * 40, 25 + Math.random() * 50, 20 + Math.random() * 30],
      rotation: Math.random() * Math.PI,
      detail: Math.floor(Math.random() * 2)
    }));
  }, []);

  return (
    <group>
      {points.map((p, i) => (
        <mesh key={i} position={p.position as any} rotation={[0, p.rotation, 0]} scale={p.scale as any}>
          <dodecahedronGeometry args={[1, p.detail]} />
          <meshStandardMaterial color="#333b2e" roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  );
};

const Rock = ({ position, scale = 1 }: any) => (
  <mesh position={position} scale={scale} castShadow receiveShadow>
    <dodecahedronGeometry args={[0.2, 0]} />
    <meshStandardMaterial color="#71717a" roughness={0.9} />
  </mesh>
);

const Bush = ({ position, scale = 1 }: any) => (
    <group position={position} scale={scale}>
        <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial color="#064e3b" roughness={1} />
        </mesh>
        <mesh position={[0.3, 0.2, 0.2]} scale={0.8} castShadow receiveShadow>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial color="#065f46" roughness={1} />
        </mesh>
        <mesh position={[-0.3, 0.1, -0.1]} scale={0.7} castShadow receiveShadow>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial color="#047857" roughness={1} />
        </mesh>
    </group>
);

const Ground = () => {
    const rocks = useMemo(() => {
        return Array.from({ length: 60 }).map(() => ({
            position: [(Math.random() - 0.5) * 80, -0.9, (Math.random() - 0.5) * 100],
            scale: 0.3 + Math.random() * 2
        }));
    }, []);

    const bushes = useMemo(() => {
        return Array.from({ length: 30 }).map(() => ({
            position: [(Math.random() - 0.5) * 80, -1, (Math.random() - 0.5) * 100],
            scale: 0.8 + Math.random() * 1.5
        }));
    }, []);

    return (
        <group>
            {/* Main Ground Plane with slight bumps */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[250, 250, 32, 32]} />
                <meshStandardMaterial 
                    color="#1a2e1a" 
                    roughness={1} 
                    metalness={0}
                />
            </mesh>
            
            {/* Path/Dirt area */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
                <planeGeometry args={[14, 250]} />
                <meshStandardMaterial color="#4a3728" roughness={1} opacity={0.6} transparent />
            </mesh>

            {/* Scattered Rocks */}
            {rocks.map((rock, i) => (
                <Rock key={i} position={rock.position} scale={rock.scale} />
            ))}

            {/* Scattered Bushes */}
            {bushes.map((bush, i) => (
                <Bush key={i} position={bush.position} scale={bush.scale} />
            ))}
        </group>
    );
};

const Birds = ({ count = 18 }) => {
    const group = useRef<THREE.Group>(null);
    const birds = useMemo(() => {
        return Array.from({ length: count }).map(() => ({
            position: [(Math.random() - 0.5) * 100, 25 + Math.random() * 20, -100 - Math.random() * 50],
            speed: 0.12 + Math.random() * 0.2,
            offset: Math.random() * Math.PI * 2,
            wingSpeed: 6 + Math.random() * 6
        }));
    }, [count]);

    useFrame((state) => {
        if (group.current) {
            group.current.children.forEach((birdGroup, i) => {
                const b = birds[i];
                const time = state.clock.elapsedTime;
                
                // Flight movement
                birdGroup.position.x += b.speed;
                birdGroup.position.y += Math.sin(time + b.offset) * 0.05;
                if (birdGroup.position.x > 150) birdGroup.position.x = -150;

                // Wing flapping
                const leftWing = birdGroup.children[0] as THREE.Mesh;
                const rightWing = birdGroup.children[1] as THREE.Mesh;
                const flap = Math.sin(time * b.wingSpeed) * 0.8;
                leftWing.rotation.z = flap;
                rightWing.rotation.z = -flap;
            });
        }
    });

    return (
        <group ref={group}>
            {birds.map((b, i) => (
                <group key={i} position={b.position as any}>
                    {/* Left Wing */}
                    <mesh position={[-0.25, 0, 0]}>
                        <planeGeometry args={[0.5, 0.1]} />
                        <meshBasicMaterial color="#111" side={THREE.DoubleSide} />
                    </mesh>
                    {/* Right Wing */}
                    <mesh position={[0.25, 0, 0]}>
                        <planeGeometry args={[0.5, 0.1]} />
                        <meshBasicMaterial color="#111" side={THREE.DoubleSide} />
                    </mesh>
                    {/* Body */}
                    <mesh>
                        <boxGeometry args={[0.1, 0.05, 0.3]} />
                        <meshBasicMaterial color="#000" />
                    </mesh>
                </group>
            ))}
        </group>
    );
};

const WheatBlade = ({ position, rotation, scale, color }: any) => {
  const mesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (mesh.current) {
      const time = state.clock.getElapsedTime();
      // Realistic wind sway
      mesh.current.rotation.x = Math.sin(time * 0.5 + position[0]) * 0.1;
      mesh.current.rotation.z = Math.cos(time * 0.3 + position[2]) * 0.05;
    }
  });

  return (
    <mesh ref={mesh} position={position} rotation={rotation} scale={scale} castShadow>
      <coneGeometry args={[0.03, 1.2, 4]} />
      <meshStandardMaterial 
        color={color} 
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
};

const WheatField = ({ count = 12000 }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const blades = useMemo(() => {
    const data = [];
    const colors = ["#4d7c0f", "#84cc16", "#d97706", "#b45309", "#422006"]; // Golden & green mix
    for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 60;
        const z = (Math.random() - 0.5) * 60;
        const scale = 0.5 + Math.random() * 1.8;
        const rotationY = Math.random() * Math.PI;
        const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);
        data.push({ x, z, scale, rotationY, color });
    }
    return data;
  }, [count]);

  useLayoutEffect(() => {
    if (!meshRef.current) return;
    blades.forEach((blade, i) => {
      meshRef.current?.setColorAt(i, blade.color);
    });
    meshRef.current.instanceColor!.needsUpdate = true;
  }, [blades]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    blades.forEach((blade, i) => {
        const { x, z, scale, rotationY } = blade;
        const windX = Math.sin(time * 0.4 + x * 0.1) * 0.12;
        const windZ = Math.cos(time * 0.3 + z * 0.1) * 0.08;
        
        dummy.position.set(x, 0.4 * scale, z);
        dummy.rotation.set(windX, rotationY, windZ);
        dummy.scale.set(1, scale, 1);
        dummy.updateMatrix();
        meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
      <coneGeometry args={[0.02, 1.2, 4]} />
      <meshStandardMaterial roughness={1} />
    </instancedMesh>
  );
};

const Tree = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    <mesh position={[0, 1.5, 0]} castShadow>
      <cylinderGeometry args={[0.2, 0.3, 3, 8]} />
      <meshStandardMaterial color="#451a03" roughness={1} />
    </mesh>
    <mesh position={[0, 4, 0]} castShadow>
      <sphereGeometry args={[1.5, 8, 8]} />
      <meshStandardMaterial color="#14532d" roughness={1} />
    </mesh>
    <mesh position={[0.8, 3.5, 0.8]} castShadow>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#166534" roughness={1} />
    </mesh>
  </group>
);

const Fence = ({ position, rotationY = 0 }: { position: [number, number, number], rotationY?: number }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {[...Array(5)].map((_, i) => (
      <React.Fragment key={i}>
        <mesh position={[i * 2, 0.5, 0]} castShadow>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial color="#3f2b1d" />
        </mesh>
        <mesh position={[i * 2 + 1, 0.8, 0]} castShadow>
          <boxGeometry args={[2.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#3f2b1d" />
        </mesh>
        <mesh position={[i * 2 + 1, 0.4, 0]} castShadow>
          <boxGeometry args={[2.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#3f2b1d" />
        </mesh>
      </React.Fragment>
    ))}
  </group>
);

const FarmShed = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* Base */}
    <mesh position={[0, 2, 0]} castShadow>
      <boxGeometry args={[6, 4, 4]} />
      <meshStandardMaterial color="#7f1d1d" roughness={1} />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 4.5, 0]} rotation={[0, 0, 0]} castShadow>
      <coneGeometry args={[4.5, 1.5, 4]} />
      <meshStandardMaterial color="#1a202c" roughness={0.5} />
    </mesh>
    {/* Door */}
    <mesh position={[0, 1.2, 2.01]} castShadow>
      <boxGeometry args={[2, 2.4, 0.1]} />
      <meshStandardMaterial color="#451a03" />
    </mesh>
  </group>
);

const Tractor = () => {
  const tractorRef = useRef<THREE.Group>(null);
  const smokeRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (tractorRef.current) {
      // Slower, more rhythmic movement
      tractorRef.current.position.x = Math.sin(time * 0.1) * 20;
      tractorRef.current.rotation.y = Math.cos(time * 0.1) > 0 ? Math.PI : 0;
      // Slight engine vibration
      tractorRef.current.position.y = -0.4 + Math.sin(time * 25) * 0.012;
    }

    if (smokeRef.current) {
        smokeRef.current.children.forEach((smoke, i) => {
            smoke.position.y += 0.02;
            smoke.scale.multiplyScalar(1.02);
            smoke.position.x += Math.sin(time + i) * 0.005;
            if (smoke.position.y > 1) {
                smoke.position.y = 0;
                smoke.scale.setScalar(0.05);
            }
        });
    }
  });

  return (
    <group ref={tractorRef} position={[0, -0.4, -8]} scale={0.8}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.5, 1, 3]} />
        <meshStandardMaterial color="#c53030" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Cabin */}
      <mesh position={[0, 1.5, -0.5]} castShadow>
        <boxGeometry args={[1.2, 1.2, 1.5]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} transparent opacity={0.6} />
      </mesh>
      {/* Driver (Simple Representaton) */}
      <mesh position={[0, 1.4, -0.4]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#d4a373" />
      </mesh>
      {/* Exhaust */}
      <group position={[0.4, 1, 1]}>
        <mesh castShadow>
            <cylinderGeometry args={[0.05, 0.05, 1.2, 8]} />
            <meshStandardMaterial color="#222" />
        </mesh>
        <group ref={smokeRef} position={[0, 0.6, 0]}>
            {[...Array(5)].map((_, i) => (
                <mesh key={i} position={[0, i * 0.2, 0]} scale={0.05}>
                    <sphereGeometry args={[1, 8, 8]} />
                    <meshBasicMaterial color="#666" transparent opacity={0.3} />
                </mesh>
            ))}
        </group>
      </group>
      {/* Wheels */}
      <mesh position={[0.9, 0.1, 1.2]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.7, 0.7, 0.5, 16]} />
        <meshStandardMaterial color="#000" roughness={1} />
      </mesh>
      <mesh position={[-0.9, 0.1, 1.2]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.7, 0.7, 0.5, 16]} />
        <meshStandardMaterial color="#000" roughness={1} />
      </mesh>
      <mesh position={[0.8, -0.1, -1]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 0.4, 16]} />
        <meshStandardMaterial color="#000" roughness={1} />
      </mesh>
      <mesh position={[-0.8, -0.1, -1]} castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 0.4, 16]} />
        <meshStandardMaterial color="#000" roughness={1} />
      </mesh>
    </group>
  );
};

const Pollen = () => {
  const points = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 200; i++) {
      temp.push({
        position: [(Math.random() - 0.5) * 50, Math.random() * 10, (Math.random() - 0.5) * 50],
        speed: 0.1 + Math.random() * 0.2,
        offset: Math.random() * 100
      });
    }
    return temp;
  }, []);

  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.children.forEach((child, i) => {
        const p = points[i];
        child.position.y += Math.sin(state.clock.elapsedTime * p.speed + p.offset) * 0.01;
        child.position.x += Math.cos(state.clock.elapsedTime * p.speed + p.offset) * 0.005;
      });
    }
  });

  return (
    <group ref={ref}>
      {points.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

const GrassPatch = ({ count = 2000 }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const blades = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 50;
        const z = (Math.random() - 0.5) * 50;
        // Don't place on the path
        if (Math.abs(x) < 4) continue;
        const scale = 0.2 + Math.random() * 0.4;
        const rotationY = Math.random() * Math.PI;
        data.push({ x, z, scale, rotationY });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    blades.forEach((blade, i) => {
        const { x, z, scale, rotationY } = blade;
        dummy.position.set(x, 0, z);
        dummy.rotation.set(Math.sin(time + x) * 0.1, rotationY, Math.cos(time + z) * 0.1);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        meshRef.current?.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <coneGeometry args={[0.05, 0.5, 3]} />
      <meshStandardMaterial color="#3f6212" roughness={1} />
    </instancedMesh>
  );
};

const Drone = () => {
  const droneRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (droneRef.current) {
      // Circle around the farm
      droneRef.current.position.x = Math.sin(time * 0.5) * 40;
      droneRef.current.position.z = Math.cos(time * 0.5) * 40 - 20;
      droneRef.current.position.y = 15 + Math.sin(time * 2) * 2;
      
      droneRef.current.rotation.y = -time * 0.5;
      droneRef.current.rotation.z = 0.2;
    }
  });

  return (
    <group ref={droneRef}>
      {/* Body */}
      <mesh>
        <boxGeometry args={[1, 0.4, 1]} />
        <meshStandardMaterial color="#222" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Propellers */}
      {[...Array(4)].map((_, i) => {
        const x = i % 2 === 0 ? 0.6 : -0.6;
        const z = i < 2 ? 0.6 : -0.6;
        return (
          <group key={i} position={[x, 0.2, z]}>
            <mesh>
              <cylinderGeometry args={[0.05, 0.05, 0.2]} />
              <meshStandardMaterial color="#111" />
            </mesh>
            <mesh position={[0, 0.1, 0]} rotation={[0, Math.PI / 4, 0]}>
               <boxGeometry args={[0.8, 0.02, 0.1]} />
               <meshBasicMaterial color="#555" />
            </mesh>
          </group>
        );
      })}
      {/* Glowing AI eye */}
      <mesh position={[0, 0, 0.51]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>
      {/* Scan Beam */}
      <mesh position={[0, -5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 8, 10, 32, 1, true]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.15} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

const FarmScene = () => {
  const { camera } = useThree();

  const [introDone, setIntroDone] = React.useState(false);

  useLayoutEffect(() => {
    // Cinematic camera intro
    gsap.fromTo(camera.position, 
      { x: -20, y: 15, z: 40 }, 
      { x: 0, y: 6, z: 20, duration: 5, ease: "power2.out", onComplete: () => setIntroDone(true) }
    );
  }, [camera]);

  useFrame((state) => {
    if (introDone) {
      // Mouse parallax
      const targetX = (state.pointer.x * 10);
      const targetY = (state.pointer.y * 5) + 6;
      
      camera.position.x += (targetX - camera.position.x) * 0.02;
      camera.position.y += (targetY - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault fov={50} />
      <Sky 
        distance={450000} 
        sunPosition={[0, 20, -100]} 
        inclination={0.4} 
        azimuth={0.25} 
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
        rayleigh={2}
      />
      <Sun />
      <Birds count={15} />
      <Mountains />
      
      <Environment preset="sunset" />
      <fogExp2 attach="fog" args={['#7dd3fc', 0.003]} />
      
      <group position={[0, 50, -150]}>
          <Cloud 
            opacity={0.8} 
            speed={0.03} 
            segments={40} 
            color="#ffffff" 
            volume={25}
          />
          <Cloud 
            position={[120, -10, -50]} 
            opacity={0.7} 
            speed={0.08} 
            segments={30} 
            color="#f0f9ff" 
            volume={20}
          />
          <Cloud 
            position={[-120, 10, -60]} 
            opacity={0.7} 
            speed={0.1} 
            segments={30} 
            color="#ffffff" 
            volume={20}
          />
          <Cloud 
            position={[0, 25, -100]} 
            opacity={0.5} 
            speed={0.05} 
            segments={50} 
            color="#fefce8" 
            volume={30}
          />
      </group>

      <ambientLight intensity={0.7} color="#ffffff" />
      <spotLight 
        position={[0, 100, -200]} 
        intensity={8} 
        castShadow 
        shadow-mapSize={[4096, 4096]} 
        angle={0.8} 
        color="#fffbeb"
      />
      <directionalLight 
        position={[0, 60, -100]} 
        intensity={2} 
        color="#fff7ed"
        castShadow
      />
      
      <group position={[0, -1, 0]}>
        <Ground />
        <GrassPatch count={5000} />
        <WheatField count={18000} />
        
        {/* Natural elements */}
        <Tree position={[-15, 0, -20]} />
        <Tree position={[20, 0, -25]} />
        <Tree position={[-25, 0, 10]} />
        <Tree position={[18, 0, 15]} />
        
        <FarmShed position={[0, 0, -35]} />
        <Fence position={[-10, 0, -10]} rotationY={0.2} />
        <Fence position={[5, 0, -10]} rotationY={-0.1} />
        
        <Tractor />
        <Pollen />
        <Drone />
        
        <ContactShadows resolution={1024} scale={60} blur={3} opacity={0.6} far={25} color="#000000" />
      </group>
    </>
  );
};

export default function ThreeFarm() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows>
        <FarmScene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F0F4F1] pointer-events-none" />
    </div>
  );
}
