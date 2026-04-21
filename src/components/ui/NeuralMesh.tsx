"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Line, MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

const nodes = [
  { id: "A", pos: [5, 2, -10], color: "#00d4ff" },
  { id: "B", pos: [-5, -3, -20], color: "#00ff41" },
  { id: "C", pos: [2, -5, -30], color: "#bf00ff" },
  { id: "D", pos: [-3, 4, -40], color: "#00d4ff" },
  { id: "E", pos: [6, -1, -50], color: "#00ff41" },
];

const connections = [
  ["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["E", "A"]
];

export const NeuralMesh = () => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.001;
    }
  });

  return (
    <group ref={meshRef}>
      {nodes.map((node, i) => (
        <Float key={i} position={node.pos as [number, number, number]} speed={2} rotationIntensity={1} floatIntensity={1}>
          <Sphere args={[0.5, 32, 32]}>
            <MeshDistortMaterial
              color={node.color}
              speed={2}
              distort={0.4}
              metalness={1}
              roughness={0.1}
            />
          </Sphere>
        </Float>
      ))}

      {connections.map(([startId, endId], i) => {
        const start = nodes.find(n => n.id === startId)?.pos as [number, number, number];
        const end = nodes.find(n => n.id === endId)?.pos as [number, number, number];
        return (
          <Line
            key={i}
            points={[start, end]}
            color="#333"
            lineWidth={0.5}
            transparent
            opacity={0.2}
          />
        );
      })}
    </group>
  );
};
