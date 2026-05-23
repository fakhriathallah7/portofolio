"use client";

export default function Hero() {
  return (
    <section id="hero"className="relative w-full h-screen min-h-screen bg-black overflow-hidden flex items-center justify-center">
      
      {/* GLOW LAYER: Completely separate from the text */}
      <div 
        className="absolute w-[60vw] h-[60vw] bg-blue-600/30 rounded-full blur-[120px] breathing-glow"
      ></div>

      {/* TEXT LAYER: No styles that might conflict */}
      <div className="relative z-10 w-full text-center pointer-events-none">
        <h1 
          className="text-[16vw] leading-[0.8] tracking-tighter text-white uppercase m-0 p-0"
          style={{ fontFamily: 'var(--font-hypik)' }}
        >
          fakhri
        </h1>
      </div>
      
    </section>
  );
}