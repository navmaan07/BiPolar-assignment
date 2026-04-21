"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchActive?: boolean;
}

export const GlitchText = ({ text, className, glitchActive = false }: GlitchTextProps) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()";

  useEffect(() => {
    if (!glitchActive) {
      setDisplayText(text);
      return;
    }

    const interval = setInterval(() => {
      setDisplayText((prev) =>
        prev
          .split("")
          .map((char, index) => {
            if (Math.random() > 0.9) {
              return chars[Math.floor(Math.random() * chars.length)];
            }
            return text[index];
          })
          .join("")
      );
    }, 100);

    return () => clearInterval(interval);
  }, [glitchActive, text]);

  return (
    <div className={cn("relative group", className)}>
      <span className={cn(
        "relative z-10",
        glitchActive && "animate-pulse"
      )}>
        {displayText}
      </span>
      {glitchActive && (
        <>
          <span className="absolute top-0 left-0 -z-10 text-accent-blue opacity-70 translate-x-[2px] translate-y-[-1px] mix-blend-screen animate-pulse">
            {displayText}
          </span>
          <span className="absolute top-0 left-0 -z-10 text-accent-purple opacity-70 translate-x-[-2px] translate-y-[1px] mix-blend-screen animate-pulse">
            {displayText}
          </span>
        </>
      )}
    </div>
  );
};
