"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Line, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useLayer } from "@/context/LayerContext";

const nodes = [
  { id: "AI", pos: [2, 1, 0], label: "Neural Compute", color: "#00d4ff" },
  { id: "IoT", pos: [-2, 2, 1], label: "Physical Mesh", color: "#00ff41" },
  { id: "VR", pos: [0, -2, 2], label: "Extended Reality", color: "#bf00ff" },
  { id: "Automation", pos: [-3, -1, 0], label: "Kinetic Flow", color: "#ff4100" },
  { id: "Surveillance", pos: [3, -2, -1], label: "Visual Intel", color: "#ffffff" },
  { id: "Retail", pos: [1, 3, -2], label: "Market Dynamics", color: "#ffff00" },
];

const connections = [
  ["AI", "IoT"], ["AI", "VR"], ["IoT", "Automation"], ["VR", "Retail"], ["Automation", "Surveillance"], ["Surveillance", "AI"]
];

function Node({ node, onHover }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + nodes.indexOf(node)) * 0.002;
    }
  });

  return (
    <group position={node.pos as [number, number, number]}>
      <mesh 
        ref={meshRef}
        onPointerOver={() => { setHovered(true); onHover(node.label); }}
        onPointerOut={() => { setHovered(false); onHover(null); }}
      >
        <sphereGeometry args={[0.3, 32, 32]} />
        <MeshDistortMaterial 
          color={hovered ? node.color : "#333"} 
          speed={2} 
          distort={0.4} 
          metalness={1} 
          roughness={0.1}
        />
      </mesh>
      <Text
        position={[0, 0.6, 0]}
        fontSize={0.2}
        color="#ffffff"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.woff"
        anchorX="center"
        anchorY="middle"
        visible={hovered}
      >
        {node.label}
      </Text>
    </group>
  );
}

function NetworkLines() {
  return (
    <group>
      {connections.map(([startId, endId], i) => {
        const start = nodes.find(n => n.id === startId)?.pos as [number, number, number];
        const end = nodes.find(n => n.id === endId)?.pos as [number, number, number];
        return (
          <Line
            key={i}
            points={[start, end]}
            color="#444"
            lineWidth={1}
            transparent
            opacity={0.3}
          />
        );
      })}
    </group>
  );
}

export const NetworkGraph = () => {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <group>
            {nodes.map((node) => (
              <Node key={node.id} node={node} onHover={setActiveLabel} />
            ))}
            <NetworkLines />
          </group>
        </Float>
      </Canvas>
      
      {activeLabel && (
        <div className="absolute bottom-10 left-10 pointer-events-none">
          <p className="text-white font-display text-4xl font-black uppercase tracking-widest animate-pulse">
            {activeLabel}
          </p>
        </div>
      )}
    </div>
  );
};
