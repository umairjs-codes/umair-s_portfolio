import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useMemo } from "react";

function NeuralNetwork() {
  const points = useRef();
  const { mouse } = useThree();

  const count = 400;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }

    return arr;
  }, []);

  useFrame(() => {
    if (points.current) {

      // smooth rotation
      points.current.rotation.y += 0.0005;

      // parallax
      points.current.rotation.x += mouse.y * 0.002;
      points.current.rotation.y += mouse.x * 0.002;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        size={0.04}
        color="#a855f7"
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

function Lines() {
  const mesh = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = [];

    for (let i = 0; i < 200; i++) {

      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 12;
      const z = (Math.random() - 0.5) * 12;

      const x2 = x + (Math.random() - 0.5) * 1.5;
      const y2 = y + (Math.random() - 0.5) * 1.5;
      const z2 = z + (Math.random() - 0.5) * 1.5;

      vertices.push(x, y, z);
      vertices.push(x2, y2, z2);
    }

    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <lineSegments ref={mesh} geometry={geometry}>
      <lineBasicMaterial
        color="#7c3aed"
        transparent
        opacity={0.3}
      />
    </lineSegments>
  );
}

export default function ParticleBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        frameloop="always"
        camera={{ position: [0, 0, 8] }}
      >
        <fog attach="fog" args={["#020617", 6, 20]} />
        <NeuralNetwork />
        <Lines />
      </Canvas>
    </div>
  );
}