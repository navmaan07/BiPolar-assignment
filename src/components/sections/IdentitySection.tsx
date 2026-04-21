"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const fragments = [
  { text: "ESTABLISHED 2020", sub: "Born in the heart of Bangalore's tech ecosystem." },
  { text: "11–50 MINDS", sub: "A lean team of polymaths, engineers, and visionaries." },
  { text: "SCALABLE IMPACT", sub: "Building systems that don't just work, they evolve." },
  { text: "BEYOND CODE", sub: "We solve physical problems with digital intelligence." },
];

export const IdentitySection = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-32 px-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-zinc-500 font-mono text-sm uppercase tracking-widest block mb-4">The_DNA_Sequence</span>
          <h2 className="text-6xl md:text-9xl font-display font-black text-white uppercase tracking-tighter leading-none">
            IDENTITY
          </h2>
        </motion.div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
          {fragments.map((frag, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, z: -100, rotateX: -20 }}
              whileInView={{ opacity: 1, z: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "glass p-10 rounded-[2rem] space-y-6 group hover:translate-y-[-10px] transition-all duration-700 hover:bg-white/10 overflow-hidden relative",
                i % 2 !== 0 && "md:mt-32"
              )}
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-purple/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              
              <h3 className="text-3xl md:text-5xl font-display font-bold leading-tight group-hover:text-accent-purple transition-colors duration-500">
                {frag.text}
              </h3>
              <p className="text-lg md:text-xl text-zinc-400 font-sans font-light leading-relaxed">
                {frag.sub}
              </p>
              
              <div className="pt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Active_Trait_0{i+1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-display font-black text-[25vw] -z-10 select-none opacity-[0.03]">
        BIPOLAR
      </div>
    </section>
  );
};
