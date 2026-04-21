"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlitchText } from "@/components/ui/GlitchText";

const systemNodes = [
  { label: "AI Neural Core", sub: "Deep learning frameworks that evolve with every data signal." },
  { label: "IoT Mesh Node", sub: "Physical sensors connected to a unified digital twin." },
  { label: "Predictive Analytics", sub: "Forecasting industrial bottlenecks before they occur." },
];

export const SystemSection = () => {
  return (
    <section className="relative min-h-[120vh] w-full flex items-center justify-end px-10 md:px-32 overflow-hidden mesh-gradient">
      <div className="max-w-2xl w-full space-y-12 z-10">
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-accent-blue font-mono text-xs uppercase tracking-[0.6em] block mb-4 opacity-50">
              Infrastructure_Scan
            </span>
            <GlitchText 
              text="THE SYSTEM"
              className="text-6xl md:text-9xl font-display font-black text-white uppercase leading-none tracking-tighter"
            />
          </motion.div>
        </div>

        <div className="space-y-6">
          {systemNodes.map((node, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-[2px] h-0 bg-accent-blue group-hover:h-full transition-all duration-500" />
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl md:text-3xl font-display font-bold group-hover:text-accent-blue transition-colors duration-300 uppercase tracking-tight">
                  {node.label}
                </h3>
                <span className="text-accent-blue/40 font-mono text-[10px] bg-white/5 px-2 py-1 rounded">0{i+1}</span>
              </div>
              <p className="text-zinc-400 font-sans text-base leading-relaxed max-w-md group-hover:text-zinc-200 transition-colors duration-300">
                {node.sub}
              </p>
              
              <div className="mt-8 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <div className="h-[1px] flex-1 bg-white/10" />
                 <span className="text-[10px] font-mono text-accent-blue">Initialize_Module</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute left-10 top-1/2 -rotate-90 text-[10px] font-mono text-white/10 tracking-[0.5em] pointer-events-none uppercase whitespace-nowrap">
        Active_Mesh_Data_Stream_v4.2.0
      </div>
      
      {/* Background elements */}
      <div className="absolute -left-20 top-1/4 w-96 h-96 bg-accent-purple/5 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};
