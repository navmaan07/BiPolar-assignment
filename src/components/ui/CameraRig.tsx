"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useScroll } from "framer-motion";
import * as THREE from "three";
import { useRef } from "react";

export const CameraRig = () => {
  const { camera } = useThree();
  const { scrollYProgress } = useScroll();
  const targetPos = useRef(new THREE.Vector3(0, 0, 10));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const scroll = scrollYProgress.get();
    
    // Path calculation: Fly down along Z and slightly Y
    // 0 -> 10 (Z)
    // 1 -> -50 (Z)
    const zPos = 10 - scroll * 100;
    const yPos = -scroll * 10;
    const xPos = Math.sin(scroll * Math.PI * 2) * 5;

    targetPos.current.set(xPos, yPos, zPos);
    
    // Smooth interpolation
    camera.position.lerp(targetPos.current, 0.1);
    
    // Constant look at
    targetLookAt.current.set(0, yPos - 2, zPos - 10);
    camera.lookAt(targetLookAt.current);
  });

  return null;
};
