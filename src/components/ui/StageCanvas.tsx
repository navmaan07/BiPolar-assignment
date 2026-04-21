"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Preload, Environment, ContactShadows, Billboard, Text, Stars } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { CameraRig } from "./CameraRig";
import { NeuralMesh } from "./NeuralMesh";
import { ParticleBackground } from "./ParticleBackground";

export const StageCanvas = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <CameraRig />
          
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow color="#00e5ff" />
          <pointLight position={[-10, -10, -10]} color="#d500f9" intensity={0.5} />
          <directionalLight position={[0, 5, 5]} intensity={0.5} color="#ffffff" />
          
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={0.5} />
          <Environment preset="night" />

          <NeuralMesh />
          <ParticleBackground />
          
          <EffectComposer multisampling={4}>
            <Bloom 
              intensity={1.2} 
              luminanceThreshold={0.2} 
              luminanceSmoothing={0.9} 
              radius={0.7} 
            />
            <Vignette eskil={false} offset={0.3} darkness={0.8} />
            <ChromaticAberration 
              offset={new THREE.Vector2(0.0005, 0.0005)} 
              radialModulation={true}
              modulationOffset={0.5}
            />
          </EffectComposer>

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};
