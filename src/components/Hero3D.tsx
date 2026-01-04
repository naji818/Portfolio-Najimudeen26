import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

const QuantumCube = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#4f6ef7"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const SecureLock = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef} position={[2.5, 0.5, -1]} scale={0.6}>
        <mesh>
          <torusGeometry args={[0.8, 0.15, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#00b4d8" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <boxGeometry args={[1.2, 1, 0.6]} />
          <meshStandardMaterial color="#00b4d8" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
};

const CloudCluster = () => {
  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[-2.5, -0.5, -1]} scale={0.5}>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[Math.sin(i * 1.2) * 1.5, Math.cos(i * 0.8) * 0.5, i * 0.2]}>
            <sphereGeometry args={[0.4 + Math.random() * 0.3, 16, 16]} />
            <MeshDistortMaterial
              color="#6366f1"
              attach="material"
              distort={0.2}
              speed={1}
              roughness={0.3}
              metalness={0.6}
              transparent
              opacity={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

const ParticleRing = () => {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={ringRef}>
      {[...Array(24)].map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const radius = 3;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, -2]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#00b4d8"
              emissive="#00b4d8"
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="absolute inset-0 -z-5">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} color="#00b4d8" intensity={0.5} />
          <pointLight position={[10, -10, 5]} color="#4f6ef7" intensity={0.5} />
          
          <QuantumCube />
          <SecureLock />
          <CloudCluster />
          <ParticleRing />
          
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero3D;
