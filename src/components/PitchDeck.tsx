import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { BrandIdentity } from '../services/geminiService';

interface PitchDeckProps {
  brand: BrandIdentity;
  logoUrl?: string;
  markUrl?: string;
  onRestart: () => void;
}

const Slide = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`snap-section relative flex items-center justify-center overflow-hidden p-12 ${className}`}>
    {children}
  </section>
);

export default function PitchDeck({ brand, logoUrl, markUrl, onRestart }: PitchDeckProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="snap-container bg-obsidian text-canvas relative">
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold origin-left z-50"
        style={{ scaleX }}
      />

      {/* Nav Dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="w-1 h-1 bg-gold/20 rounded-full" />
        ))}
      </div>

      {/* Slide 0 - Hero */}
      <Slide>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-center space-y-12 max-w-4xl"
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-gold font-mono mb-8 block">Category Frame</span>
          <h1 className="text-7xl md:text-8xl font-light tracking-tighter leading-none mb-12">
            Revenue is a <span className="text-gold italic">Learning System.</span> <br />
            Not a workflow.
          </h1>
          
          {/* Animated Loop Diagram Placeholder */}
          <div className="relative w-64 h-64 mx-auto">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute inset-0 border border-gold/20 rounded-full border-dashed"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute inset-4 border border-white/5 rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 bg-gold rounded-full blur-[2px]" />
            </div>
          </div>
        </motion.div>
      </Slide>

      {/* Slide 1 - Identity */}
      <Slide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center max-w-6xl w-full">
          <div className="relative aspect-square flex items-center justify-center bg-[#111] border border-border rounded-sm">
             <motion.div 
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ repeat: Infinity, duration: 8 }}
               className="absolute w-64 h-64 border border-gold/10 rounded-full"
             />
             <motion.div 
               animate={{ scale: [1, 1.2, 1] }}
               transition={{ repeat: Infinity, duration: 12 }}
               className="absolute w-48 h-48 border border-white/5 rounded-full"
             />
             {logoUrl ? (
               <img src={logoUrl} alt="Logo" className="w-48 h-48 object-contain z-10" />
             ) : (
               <div className="w-12 h-12 bg-white/10 rounded-full" />
             )}
          </div>
          <div className="space-y-8">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Layer 01 // Identity</span>
            <h2 className="text-5xl font-serif leading-tight">Moat framing: <br />"brand memory compounds."</h2>
            <p className="text-muted text-lg leading-relaxed font-light">
              Visual identity as a cryptographic signature. {brand.name} establishes a permanent presence in the market headspace. 
              {brand.personality}
            </p>
          </div>
        </div>
      </Slide>

      {/* Slide 2 - Execution */}
      <Slide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center max-w-6xl w-full">
          <div className="order-2 md:order-1 space-y-8">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Layer 02 // Execution</span>
            <h2 className="text-5xl font-serif leading-tight">Proof point: <br />11+ verticals, in production.</h2>
            <p className="text-muted text-lg leading-relaxed font-light">
              We don't launch features. We capture territory. High-velocity deployment across a pulsing channel grid.
            </p>
          </div>
          <div className="order-1 md:order-2 relative aspect-square grid grid-cols-4 gap-2 p-8 bg-[#111] border border-border rounded-sm">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.1, 0.4, 0.1], scale: [0.95, 1, 0.95] }}
                transition={{ repeat: Infinity, duration: 2 + Math.random() * 2, delay: Math.random() * 2 }}
                className="bg-gold/40 h-full w-full rounded-sm"
              />
            ))}
          </div>
        </div>
      </Slide>

      {/* Slide 3 - Learning */}
      <Slide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center max-w-6xl w-full">
          <div className="relative aspect-square flex flex-col items-center justify-center bg-[#111] border border-border rounded-sm overflow-hidden p-8">
             <div className="w-full space-y-3 font-mono text-[9px] uppercase tracking-wider text-gold/60">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 3, repeatDelay: 1 }}
                  className="flex justify-between border-b border-gold/10 pb-1"
                >
                  <span>event.stream</span>
                  <span className="text-white">brand.updated</span>
                </motion.div>
                <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ repeat: Infinity, duration: 3, delay: 1, repeatDelay: 1 }}
                  className="flex justify-between border-b border-gold/10 pb-1"
                >
                  <span>event.stream</span>
                  <span className="text-white">content.generated</span>
                </motion.div>
                <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ repeat: Infinity, duration: 3, delay: 2, repeatDelay: 1 }}
                  className="flex justify-between border-b border-gold/10 pb-1"
                >
                  <span>event.stream</span>
                  <span className="text-white">policy.learned</span>
                </motion.div>
             </div>
             
             <div className="mt-12 w-48 h-48 border border-white/5 rounded-full relative flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  className="absolute inset-0 border border-gold/20 rounded-full border-dashed"
                />
                <div className="w-12 h-12 bg-gold/10 rounded-full blur-xl animate-pulse" />
                <div className="w-2 h-2 bg-gold rounded-full" />
             </div>
          </div>
          <div className="space-y-8">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Layer 03 // Learning</span>
            <h2 className="text-5xl font-serif leading-tight">The real pitch: <br />"the data moat builds itself."</h2>
            <p className="text-muted text-lg leading-relaxed font-light">
              Every interaction is a telemetry event. The system doesn't just execute; it observes, adapts, and hardens your competitive advantage with every cycle.
            </p>
          </div>
        </div>
      </Slide>

      {/* Slide 4 - The Full Loop */}
      <Slide>
        <div className="max-w-6xl w-full space-y-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "Identity", sub: "Brand Memory" },
               { label: "Execution", sub: "Territory Capture" },
               { label: "Learning", sub: "Data Intelligence" },
               { label: "Revenue", sub: "Feedback System" }
             ].map((node, i) => (
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-[#111] border border-border p-8 rounded-sm space-y-4"
               >
                 <span className="text-[9px] uppercase tracking-widest text-[#525252]">Node 0{i+1}</span>
                 <h3 className="text-2xl font-serif text-white">{node.label}</h3>
                 <p className="text-[10px] text-gold uppercase tracking-[0.2em]">{node.sub}</p>
               </motion.div>
             ))}
          </div>
          <div className="text-center pt-8">
             <p className="text-3xl font-light italic text-[#A3A3A3] max-w-2xl mx-auto">
               "The moat is not what we built yesterday. It is the rate at which we learn today."
             </p>
          </div>
        </div>
      </Slide>

      {/* Slide 5 - The Ask */}
      <Slide className="bg-gold text-obsidian">
        <div className="text-center space-y-12">
          <span className="text-[10px] tracking-[0.6em] uppercase font-mono font-bold">Conclusion</span>
          <h2 className="text-6xl md:text-8xl font-serif leading-none tracking-tighter">
            We're scaling a <br />
            <span className="italic">working system.</span>
          </h2>
          <div className="pt-12 flex flex-col items-center gap-8">
             <button 
              onClick={onRestart}
              className="px-12 py-6 border border-obsidian rounded-sm text-xs uppercase tracking-[0.3em] font-bold hover:bg-obsidian hover:text-white transition-all"
             >
                Restart Synthesis
             </button>
             <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">BrandSmith © 2026 // Empire Gold Thesis</p>
          </div>
        </div>
      </Slide>

    </div>
  );
}
