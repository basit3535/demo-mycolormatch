import Image from "next/image";
import Hero from "./components/hero";
import AnalysisSection from "./components/AnalysisSection";

export default function Home() {
  return (
    <>
      <div className="relative">
        {/* Top fade */}
        <div className="absolute top-0 left-0 w-full h-20 
                        bg-gradient-to-b from-[#EDEBEC] to-transparent 
                        pointer-events-none z-10" />

        <Hero />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 w-full h-20 
                        bg-gradient-to-t from-[#EDEBEC] to-transparent 
                        pointer-events-none z-10" />
      </div>

      <AnalysisSection />
    </>
  );
}
