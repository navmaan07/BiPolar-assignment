"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveHorizontal, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export const ImpactSection = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = ("touches" in e ? e.touches[0].clientX : e.clientX) - left;
    const pos = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPos(pos);
  };

  return (
    <section className="relative min-h-screen w-full py-20 px-10 flex flex-col items-center justify-center">
      <div className="max-w-7xl w-full space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <span className="text-accent-green font-mono text-xs uppercase tracking-[0.6em] block mb-2 opacity-60">
              Case_Study_Analysis
            </span>
            <h2 className="heading-xl !text-7xl md:!text-9xl !leading-[0.8] mb-4">
              REAL WORLD <br /> <span className="text-accent-green drop-shadow-[0_0_15px_rgba(0,255,65,0.4)]">IMPACT</span>
            </h2>
          </div>
          <p className="text-zinc-400 font-sans text-lg max-w-md leading-relaxed">
            From the textile floor to the automotive assembly line, we bridge the gap between physical labor and digital precision.
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          className="relative aspect-[21/9] w-full overflow-hidden rounded-3xl cursor-ew-resize select-none glass-dark group shadow-[0_0_50px_rgba(0,0,0,0.5)] border-white/5"
        >
          {/* BEFORE LAYER (Chaos) */}
          <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center opacity-40">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            <div className="text-zinc-600 font-display text-[15vw] font-black opacity-10 select-none">STATIC</div>
          </div>

          {/* AFTER LAYER (Optimized) */}
          <div 
            className="absolute inset-0 glass-dark bg-accent-green/[0.02] flex items-center justify-center overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <div className="absolute inset-0 bg-black/80" />
            
            {/* Visualizing flow and data */}
            <div className="w-full h-full p-20 flex items-center justify-between gap-10">
              <div className="flex-1 space-y-8 z-10">
                <div className="space-y-2">
                  <div className="h-1 w-full bg-accent-green/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-green shadow-[0_0_15px_rgba(0,255,65,0.5)]" 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[10px] text-accent-green uppercase">
                    <span>Active_Throughput</span>
                    <span>99.2% Opti_Flow</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Latency", val: "-84%" },
                    { label: "Precision", val: "+92%" },
                  ].map((stat, i) => (
                    <div key={i} className="glass p-4 rounded-xl">
                      <div className="text-accent-green font-display text-4xl font-black">{stat.val}</div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 hidden md:flex justify-end">
                <div className="w-64 h-64 border border-accent-green/20 rounded-full flex items-center justify-center animate-[pulse_4s_easeInOut_infinite]">
                  <div className="w-48 h-48 border border-accent-green/40 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                    <div className="w-4 h-4 bg-accent-green rounded-full shadow-[0_0_20px_rgba(0,255,65,1)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDER HANDLE */}
          <div 
            className="absolute top-0 bottom-0 w-[1px] bg-white/20 z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 glass rounded-full flex items-center justify-center shadow-2xl text-white group-hover:scale-110 transition-transform">
              <MoveHorizontal size={24} className="animate-pulse" />
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-zinc-500 font-mono text-[10px] uppercase tracking-widest border-t border-white/5 pt-8">
          <div className="flex gap-10">
            <div>Sector: Textile_Auto</div>
            <div>Model: BP_VQA_v2</div>
          </div>
          <button className="flex items-center gap-2 text-white hover:text-accent-green transition-colors group">
            Deep_Dive_Story <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
