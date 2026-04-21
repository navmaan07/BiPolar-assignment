"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Activity, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export const ConnectSection = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-10 overflow-hidden">
      <div className="relative z-10 w-full max-w-5xl glass-dark p-12 md:p-20 rounded-[3rem] border-white/5 backdrop-blur-3xl space-y-16 shadow-[0_0_100px_rgba(0,0,0,0.8)]">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="space-y-4">
            <span className="text-accent-blue font-mono text-sm uppercase tracking-[0.5em] block">
              Direct_Uplink_Activated
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-black text-white uppercase tracking-tighter leading-none">
              SEND A <br /> <span className="text-glow-blue">SIGNAL</span>
            </h2>
          </div>
          
          <div className="flex flex-col gap-4">
             {[
               { icon: <Activity size={14} />, text: "Uptime: 99.9%", color: "text-accent-green" },
               { icon: <ShieldCheck size={14} />, text: "Security: AES_256", color: "text-accent-blue" },
               { icon: <Zap size={14} />, text: "Relay: BANGALORE_HUB", color: "text-accent-purple" },
             ].map((stat, i) => (
               <div key={i} className="flex items-center gap-3 glass px-4 py-2 rounded-full border-white/5 bg-white/[0.02]">
                 <span className={stat.color}>{stat.icon}</span>
                 <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">{stat.text}</span>
               </div>
             ))}
          </div>
        </div>

        <form onSubmit={handleSend} className="space-y-12">
          <div className="relative w-full">
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase ml-2">Operator_Id</label>
                    <input 
                      type="text" 
                      placeholder="NAME_OR_CODE"
                      className="w-full glass bg-white/[0.02] border-white/10 p-6 font-mono text-white placeholder:text-zinc-700 outline-none focus:border-accent-blue focus:bg-white/[0.05] transition-all rounded-2xl"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase ml-2">Return_Relay</label>
                    <input 
                      type="email" 
                      placeholder="EMAIL_HOST"
                      className="w-full glass bg-white/[0.02] border-white/10 p-6 font-mono text-white placeholder:text-zinc-700 outline-none focus:border-accent-purple focus:bg-white/[0.05] transition-all rounded-2xl"
                      required
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase ml-2">Packet_Data</label>
                    <textarea 
                      placeholder="YOUR_MESSAGE_STREAM"
                      rows={4}
                      className="w-full glass bg-white/[0.02] border-white/10 p-6 font-mono text-white placeholder:text-zinc-700 outline-none focus:border-accent-green focus:bg-white/[0.05] transition-all rounded-2xl resize-none"
                      required
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center space-y-8 py-10"
                >
                  <div className="w-32 h-32 rounded-full glass border-accent-green bg-accent-green/5 flex items-center justify-center animate-bounce shadow-[0_0_50px_rgba(0,255,65,0.2)]">
                    <Send className="text-accent-green" size={48} />
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-accent-green font-display text-5xl font-black uppercase tracking-tighter">DATA_TRANSMITTED</div>
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Awaiting_Neural_Sync...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-10 border-t border-white/5 pt-12">
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(0, 212, 255, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              disabled={isSent}
              className={cn(
                "px-16 py-6 rounded-full font-display font-black text-2xl uppercase tracking-widest transition-all",
                isSent ? "bg-zinc-900 text-zinc-700" : "bg-white text-black hover:bg-accent-blue"
              )}
            >
              Initiate Relay
            </motion.button>
            <div className="space-y-1 text-center md:text-left">
               <div className="text-[10px] font-mono text-zinc-500 uppercase">System_Availability</div>
               <div className="text-white font-display text-lg font-bold">24/7 UNINTERRUPTED</div>
            </div>
          </div>
        </form>
      </div>

      <div className="absolute top-1/2 left-10 -translate-y-1/2 font-mono text-[8px] text-zinc-700 tracking-[0.5em] rotate-180 [writing-mode:vertical-rl] opacity-40">
        BIPOLAR_FACTORY_RELAY_v.4.0.1
      </div>
    </section>
  );
};
