import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function NeuralNetwork({ hovered }) {

const group = useRef();

const particleCount = 180;

const positions = useMemo(() => {


const arr = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {

  const r = 2 + Math.random() * 1.5;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.random() * Math.PI;

  arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  arr[i * 3 + 2] = r * Math.cos(phi);
}

return arr;


}, []);

const connections = useMemo(() => {


const lines = [];

for (let i = 0; i < particleCount; i++) {

  for (let j = i + 1; j < particleCount; j++) {

    if (Math.random() < 0.025) {

      lines.push(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2],

        positions[j * 3],
        positions[j * 3 + 1],
        positions[j * 3 + 2]
      );

    }

  }

}

return new Float32Array(lines);

}, [positions]);

useFrame(({ clock, mouse }) => {


const t = clock.getElapsedTime();

if (!group.current) return;

// slow brain rotation
group.current.rotation.y = t * 0.15;
group.current.rotation.x = Math.sin(t * 0.25) * 0.2;

// mouse parallax
group.current.rotation.y += mouse.x * 0.3;
group.current.rotation.x += mouse.y * 0.2;

// pulse activity
const pulse = hovered ? 1.25 + Math.sin(t * 4) * 0.08 : 1;

group.current.scale.set(pulse, pulse, pulse);


});

return (


<group ref={group}>

  {/* neurons */}

  <points>

    <bufferGeometry>

      <bufferAttribute
        attach="attributes-position"
        array={positions}
        count={positions.length / 3}
        itemSize={3}
      />

    </bufferGeometry>

    <pointsMaterial
      size={0.07}
      color="#d8b4fe"
      transparent
      opacity={1}
    />

  </points>

  {/* neural connections */}

  <lineSegments>

    <bufferGeometry>

      <bufferAttribute
        attach="attributes-position"
        array={connections}
        count={connections.length / 3}
        itemSize={3}
      />

    </bufferGeometry>

    <lineBasicMaterial
      color="#9333ea"
      transparent
      opacity={hovered ? 0.8 : 0.3}
    />

  </lineSegments>

</group>


);

}

export default function AIBrainBackground({ hovered }) {

return (


<div className="absolute inset-0 z-0 pointer-events-none opacity-70">

  <Canvas camera={{ position: [0, 0, 4] }}>

    <fog attach="fog" args={["#020617", 3, 10]} />

    <NeuralNetwork hovered={hovered} />

  </Canvas>

</div>


);

}
