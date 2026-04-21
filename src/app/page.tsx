import { OriginSection } from "@/components/sections/OriginSection";
import { SystemSection } from "@/components/sections/SystemSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { LabSection } from "@/components/sections/LabSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { ConnectSection } from "@/components/sections/ConnectSection";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      
      {/* Immersive Zones */}
      <div id="origin"><OriginSection /></div>
      <div id="system"><SystemSection /></div>
      <div id="impact"><ImpactSection /></div>
      <div id="lab"><LabSection /></div>
      <div id="identity"><IdentitySection /></div>
      <div id="connect"><ConnectSection /></div>
    </main>
  );
}

