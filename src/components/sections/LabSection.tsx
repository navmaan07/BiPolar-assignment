"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlitchText } from "@/components/ui/GlitchText";
import { Shield, Zap, Terminal } from "lucide-react";

export const LabSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [randomWidths, setRandomWidths] = useState<number[]>([]);

  React.useEffect(() => {
    setRandomWidths([Math.random() * 80 + 20, Math.random() * 80 + 20, Math.random() * 80 + 20]);
  }, []);

  const features = [
    { 
      title: "Neural Overdrive", 
      desc: "Accelerating industrial throughput with real-time AI inference.",
      icon: <Zap className="text-accent-blue" size={20} />,
      status: "ACTIVE"
    },
    { 
      title: "Ethical Mesh", 
      desc: "Human-centric AI safety protocols integrated into core logic.",
      icon: <Shield className="text-accent-purple" size={20} />,
      status: "MONITORING"
    },
    { 
      title: "Compute Core", 
      desc: "Distributed intelligence nodes for multi-site synchronization.",
      icon: <Terminal className="text-accent-green" size={20} />,
      status: "OPTIMIZED"
    },
  ];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center p-10 overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-zinc-500 font-mono text-xs uppercase tracking-[0.6em] block opacity-60">
              Digital_Lab_Interface
            </span>
            <GlitchText 
              text="THE LAB"
              className="text-8xl md:text-[10rem] font-display font-black text-white leading-[0.7] tracking-tighter"
            />
          </div>

          <div className="space-y-4">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                onMouseEnter={() => setActiveTab(i)}
                className={cn(
                  "glass p-6 rounded-2xl cursor-pointer transition-all duration-500 group",
                  activeTab === i ? "bg-white/10 border-white/20 scale-105" : "opacity-50 hover:opacity-80"
                )}
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 glass rounded-xl bg-black/20 group-hover:bg-white/10 transition-colors">
                    {f.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">{f.title}</h3>
                      <span className={cn(
                        "text-[10px] font-mono px-2 py-0.5 rounded border",
                        i === 0 ? "text-accent-blue border-accent-blue/30" : 
                        i === 1 ? "text-accent-purple border-accent-purple/30" : "text-accent-green border-accent-green/30"
                      )}>{f.status}</span>
                    </div>
                    <p className="text-zinc-500 font-sans text-sm">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D Visual Hub for the Lab section */}
        <div className="relative aspect-square w-full hidden lg:flex items-center justify-center">
          <div className="absolute inset-0 glass rounded-[4rem] bg-black/40 rotate-12 scale-90 opacity-20" />
          <div className="absolute inset-0 glass rounded-[4rem] bg-black/60 -rotate-6" />
          
          <div className="relative z-10 w-full p-20 space-y-10">
             <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div className="font-mono text-xs text-zinc-500">LAB_ENV_REactive_v.1</div>
                <div className="text-accent-blue font-mono text-xl animate-pulse">00:42:11:09</div>
             </div>
             
             <div className="space-y-4">
               {[0, 1, 2].map(i => (
                 <div key={i} className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-green"
                      style={{ width: `${randomWidths[i] || 0}%` }}
                      initial={{ width: 0 }}
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        width: `${randomWidths[i] || 0}%` 
                      }}
                      transition={{ 
                        opacity: { duration: 2, repeat: Infinity, delay: i * 0.5 },
                        width: { duration: 1, ease: "easeOut" }
                      }}
                    />
                 </div>
               ))}
             </div>

             <div className="grid grid-cols-2 gap-8 pt-10">
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Process_Intel</div>
                  <div className="glass p-4 rounded-xl font-display text-2xl font-bold">SY-882</div>
                </div>
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase">Mesh_Sync</div>
                  <div className="glass p-4 rounded-xl font-display text-2xl font-bold text-accent-purple">99%</div>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 flex flex-col items-end opacity-20 select-none">
        <div className="text-white font-mono text-xs">MODEL_ID: X-992-BETA</div>
        <div className="text-white font-mono text-xs uppercase tracking-widest">Environment: Digital_Laboratory</div>
      </div>
    </section>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
