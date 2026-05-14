import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface LandingProps {
  onGenerate: (mission: string) => void;
  isLoading: boolean;
  status: string;
}

export default function Landing({ onGenerate, isLoading, status }: LandingProps) {
  const [mission, setMission] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mission.trim()) {
      onGenerate(mission);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-obsidian">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full text-center space-y-12"
      >
        <div className="space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gold/30 rounded-full text-gold text-xs font-mono tracking-widest uppercase mb-4"
          >
            <Sparkles size={12} />
            AI-Powered Brand Systems
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-serif tracking-tighter text-white leading-tight">
            The era of <br />
            <span className="italic text-gold">Observed Systems.</span>
          </h1>
          <p className="text-muted text-lg max-w-xl mx-auto leading-relaxed font-light">
            Distill your mission into a structural consequence. Built on the Obsidian + Empire Gold thesis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative group">
          <textarea
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            placeholder="“We noticed something broken...” Describe why your system is an inevitability."
            className="w-full h-48 p-8 rounded-sm bg-[#141414] border border-border focus:border-gold/50 focus:ring-0 text-lg placeholder:text-muted/30 transition-all resize-none shadow-2xl text-canvas"
            disabled={isLoading}
          />
          
          <div className="absolute bottom-6 right-6">
            <button
              type="submit"
              disabled={isLoading || !mission.trim()}
              className="flex items-center gap-2 px-8 py-4 bg-gold text-obsidian rounded-sm font-bold tracking-tight disabled:opacity-20 transition-all hover:brightness-110 active:scale-95 shadow-xl shadow-gold/10"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span className="uppercase text-[10px] tracking-widest">{status}</span>
                </>
              ) : (
                <>
                  <span className="uppercase text-[10px] tracking-widest">Forge System</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </div>
        </form>

        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 text-muted font-mono text-[10px] uppercase tracking-[0.4em]"
            >
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.5, 1], rotate: [0, 90, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                    className="w-1.5 h-1.5 bg-gold rounded-full"
                  />
                ))}
              </div>
              <span>Synchronizing Model & Vision</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
