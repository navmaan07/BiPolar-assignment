"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useLayer } from "@/context/LayerContext";
import { cn } from "@/lib/utils";

export const CustomCursor = () => {
  const { mode } = useLayer();
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === "pointer");
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  const color = mode === "machine" ? "var(--accent-purple)" : "var(--accent-blue)";

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Outer Ring */}
      <motion.div
        className="absolute top-0 left-0 w-12 h-12 border border-white/20 rounded-full flex items-center justify-center"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          left: -24,
          top: -24,
        }}
      >
        <motion.div 
          animate={{
            rotate: 360,
            scale: isPointer ? 1.5 : 1,
            borderColor: isPointer ? color : "rgba(255,255,255,0.2)",
          }}
          transition={{ rotate: { duration: 10, repeat: Infinity, ease: "linear" } }}
          className="absolute inset-0 border-t-2 border-transparent rounded-full"
        />
        
        {/* Crosshair */}
        <div className="relative w-full h-full flex items-center justify-center opacity-40">
           <div className="absolute w-[1px] h-2 bg-white -top-1" />
           <div className="absolute w-[1px] h-2 bg-white -bottom-1" />
           <div className="absolute h-[1px] w-2 bg-white -left-1" />
           <div className="absolute h-[1px] w-2 bg-white -right-1" />
        </div>
      </motion.div>

      {/* Main Dot */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-2 rounded-full mix-blend-screen"
        style={{
          translateX: cursorX,
          translateY: cursorY,
          backgroundColor: color,
          left: -4,
          top: -4,
          boxShadow: `0 0 15px ${color}`,
        }}
        animate={{
          scale: isPointer ? 0.5 : 1,
        }}
      />

      {/* Coordinate Display */}
      <motion.div
        className="absolute top-0 left-0 ml-8 mt-8 font-mono text-[8px] text-white/40 uppercase tracking-widest leading-none pointer-events-none"
        style={{
          translateX: cursorX,
          translateY: cursorY,
        }}
      >
        <div className="flex flex-col gap-1">
          <span>X: {cursorX.get().toFixed(0)}</span>
          <span>Y: {cursorY.get().toFixed(0)}</span>
          <span>MODE: {mode.toUpperCase()}</span>
        </div>
      </motion.div>
    </div>
  );
};
