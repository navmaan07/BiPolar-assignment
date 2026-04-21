"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useLayer } from "@/context/LayerContext";
import { GlitchText } from "@/components/ui/GlitchText";
import { cn } from "@/lib/utils";

export const OriginSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  const opacity = useTransform(smoothProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.5]);
  const rotateX = useTransform(smoothProgress, [0, 1], [0, 20]);
  const yTranslate = useTransform(smoothProgress, [0, 1], [0, -100]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[120vh] w-full flex items-center justify-center overflow-hidden perspective-2000"
    >
      <motion.div 
        style={{ opacity, scale, rotateX, y: yTranslate }}
        className="relative z-10 max-w-7xl text-center space-y-12 px-10"
      >
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, z: -100 }}
            animate={{ opacity: 1, z: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-accent-blue font-mono text-sm uppercase tracking-[0.8em] block mb-8 opacity-60">
              [ System_Execution_v4.0 ]
            </span>
            <h1 className="heading-xl text-glow-blue relative">
              <span className="relative z-10">DUALITY</span>
              <br /> 
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.8, x: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-transparent border-t border-white/5 pt-4 mt-8 inline-block italic bg-clip-text bg-gradient-to-r from-accent-blue via-white to-accent-purple"
              >
                In Action
              </motion.span>
            </h1>
          </motion.div>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-xl md:text-3xl font-sans max-w-3xl mx-auto text-zinc-400 font-light leading-relaxed px-10"
        >
          Architecting <span className="text-white font-medium">Resilient</span> intelligence systems for the industrial <span className="text-accent-purple select-none cursor-crosshair hover:text-white transition-colors duration-300">vanguard</span>.
        </motion.p>

        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "10rem" }}
          transition={{ delay: 1.2, duration: 1.5, ease: "circOut" }}
          className="h-[1px] bg-gradient-to-r from-transparent via-accent-blue to-transparent mx-auto opacity-30"
        />
      </motion.div>

      {/* Spatial HUD Elements */}
      <div className="absolute inset-0 flex flex-col justify-between p-12 pointer-events-none">
        <div className="flex justify-between font-mono text-[10px] tracking-[0.5em] uppercase opacity-30">
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 bg-accent-blue rounded-full animate-ping" />
              Lat: 12.9716° N
            </span>
            <span>Long: 77.5946° E</span>
          </div>
          <div className="hidden md:block">Terminal: BP_FACTORY_01</div>
        </div>
        
        <div className="flex justify-center flex-col items-center gap-4 mb-20 animate-bounce opacity-40">
           <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
           <span className="font-mono text-[9px] tracking-widest uppercase">Initiate_Sequence</span>
        </div>

        <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-12 font-mono text-[8px] opacity-20 uppercase tracking-widest [writing-mode:vertical-rl]">
           <span>01_Protocol</span>
           <span>02_Integration</span>
           <span>03_Deployment</span>
        </div>
      </div>
      
      {/* Distant Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
