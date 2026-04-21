"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type LayerMode = "human" | "machine";

interface LayerContextType {
  mode: LayerMode;
  setMode: (mode: LayerMode) => void;
  toggleMode: () => void;
  intensity: number; // 0 to 1, useful for blending
  setIntensity: (val: number) => void;
}

const LayerContext = createContext<LayerContextType | undefined>(undefined);

export const LayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<LayerMode>("human");
  const [intensity, setIntensity] = useState(0);

  const toggleMode = () => setMode((prev) => (prev === "human" ? "machine" : "human"));

  const value = React.useMemo(() => ({
    mode,
    setMode,
    toggleMode,
    intensity,
    setIntensity
  }), [mode, intensity]);

  return (
    <LayerContext.Provider value={value}>
      {children}
    </LayerContext.Provider>
  );
};

export const useLayer = () => {
  const context = useContext(LayerContext);
  if (!context) {
    throw new Error("useLayer must be used within a LayerProvider");
  }
  return context;
};
