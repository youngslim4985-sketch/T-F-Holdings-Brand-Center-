import React from 'react';
import { motion } from 'motion/react';
import { Download, Copy, Check, Printer } from 'lucide-react';
import { BrandIdentity } from '../services/geminiService';

interface BrandDashboardProps {
  brand: BrandIdentity;
  logoUrl?: string;
  markUrl?: string;
  onRestart: () => void;
}

export default function BrandDashboard({ brand, logoUrl, markUrl, onRestart }: BrandDashboardProps) {
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-obsidian text-canvas min-h-screen">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto px-10 py-16 space-y-16 print:max-w-none print:p-0 print:m-0"
      >
        {/* Header / Brand Overview */}
        <header className="flex flex-col md:flex-row justify-between items-end border-b border-border pb-12 gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-muted font-medium">Brand Bible v1.0</span>
            <h1 className="text-6xl font-light tracking-tighter text-white font-serif uppercase">{brand.name}</h1>
          </div>
          <div className="max-w-md text-right md:text-right text-left">
            <p className="text-sm leading-relaxed text-muted italic">
              "{brand.tagline}"
            </p>
          </div>
        </header>

        {/* Visual Strategy Grid */}
        <div className="grid grid-cols-12 gap-8">
          
          {/* Left Column: Visual Assets */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
            {/* Primary Logo */}
            <div className="bg-[#111] border border-border rounded-sm p-12 flex flex-col items-center justify-center relative min-h-[400px] overflow-hidden">
              <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-[#525252]">Primary Mark</div>
              {logoUrl ? (
                <img src={logoUrl} alt="Primary Logo" className="max-w-full max-h-full object-contain image-render-auto" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-32 h-32 border border-gold/20 flex items-center justify-center relative rotate-45">
                   <div className="w-16 h-16 bg-gold/10 -rotate-45" />
                </div>
              )}
              <div className="mt-8 text-xl tracking-[0.3em] font-light text-white uppercase">{brand.name}</div>
            </div>

            {/* Secondary Mark */}
            <div className="bg-[#111] border border-border p-12 flex flex-col items-center justify-center relative min-h-[300px]">
              <div className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-[#525252]">Secondary Icon</div>
              {markUrl ? (
                <img src={markUrl} alt="Secondary Mark" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-16 h-16 border-2 border-gold/20 rounded-full" />
              )}
            </div>
          </div>

          {/* Right Column: Personality & Typography */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            
            {/* Brand Personality */}
            <div className="bg-[#111] border border-border p-10 flex flex-col gap-6">
              <div className="text-[9px] uppercase tracking-widest text-[#525252]">03. Personality & Voice</div>
              <p className="text-3xl font-serif text-white leading-snug italic">
                "{brand.personality}"
              </p>
            </div>

            {/* Typography */}
            <div className="bg-[#111] border border-border p-10 flex-grow">
              <div className="text-[9px] uppercase tracking-widest text-[#525252] mb-8">04. Typography Grid</div>
              <div className="space-y-12">
                <div>
                  <span className="block text-[10px] text-muted mb-4">Header Font: {brand.typography.header.font}</span>
                  <p className="text-4xl text-white font-serif leading-tight italic" style={{ fontFamily: `"${brand.typography.header.font}", serif` }}>
                    The Art of Defensive Perspective.
                  </p>
                  <p className="text-xs text-muted mt-4 font-light leading-relaxed">{brand.typography.header.description}</p>
                </div>
                <div className="border-t border-border pt-8">
                  <span className="block text-[10px] text-muted mb-4">Body Font: {brand.typography.body.font}</span>
                  <p className="text-sm text-canvas leading-relaxed overflow-hidden" style={{ fontFamily: `"${brand.typography.body.font}", sans-serif` }}>
                    Architecture is the learned game, correct and magnificent, of forms assembled in the light. 
                    Our visual systems emphasize the negative space between decisions, ensuring every mark has a structural consequence.
                  </p>
                  <p className="text-xs text-muted mt-4 font-light leading-relaxed">{brand.typography.body.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette Section */}
        <section className="space-y-6 pt-8">
          <div className="text-[9px] uppercase tracking-widest text-[#525252]">05. Color Specification</div>
          <div className="flex flex-wrap md:flex-nowrap gap-4 h-48">
            {brand.colors.map((color, idx) => (
              <div key={idx} className="flex-1 flex flex-col min-w-[120px]">
                <div 
                  className="flex-grow border border-border cursor-pointer relative group transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: color.hex }}
                  onClick={() => copyToClipboard(color.hex, `db-hex-${idx}`)}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    {copied === `db-hex-${idx}` ? <Check size={16} /> : <Copy size={16} />}
                  </div>
                </div>
                <div className="mt-3">
                  <span className="block text-[10px] text-white font-mono uppercase tracking-widest">{color.hex}</span>
                  <span className="block text-[9px] text-muted uppercase font-bold mt-1">{color.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-[#404040] uppercase tracking-[0.2em] pt-12 border-t border-border gap-6 no-print">
          <div className="flex items-center gap-6">
            <button onClick={onRestart} className="hover:text-gold transition-colors font-bold">Restart Synthesis</button>
            <span className="opacity-20">//</span>
            <span>BrandSmith v1.0</span>
          </div>
          <div className="flex gap-6">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 text-gold hover:brightness-110 transition-all font-bold"
            >
              <Printer size={12} />
              Export Brand Bible (PDF)
            </button>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
