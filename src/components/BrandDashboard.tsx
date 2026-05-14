import React from 'react';
import { motion } from 'motion/react';
import { Download, Copy, Check } from 'lucide-react';
import { BrandIdentity, BrandColor } from '../services/geminiService';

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
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto px-6 py-12 space-y-24"
    >
      {/* Header / Cover */}
      <section className="text-center space-y-6 pt-12 border-b border-black/10 pb-24">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-black/40">The Identity of</span>
          <h1 className="text-7xl md:text-8xl font-serif tracking-tight mt-4">{brand.name}</h1>
          <p className="text-xl text-black/60 font-light italic mt-4">{brand.tagline}</p>
        </motion.div>
      </section>

      {/* Visual Identity / Logos */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 font-bold">01. Primary Logo</h2>
            <div className="aspect-square bg-gray-50 border border-black/5 rounded-2xl flex items-center justify-center p-12 relative group overflow-hidden">
              {logoUrl ? (
                <img src={logoUrl} alt="Primary Logo" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
              ) : (
                <div className="animate-pulse w-32 h-32 bg-black/5 rounded-full" />
              )}
            </div>
          </div>
          <p className="text-sm text-black/50 leading-relaxed max-w-md">
            This mark is the primary visual representation of {brand.name}. It should be used on all official communications where space permits.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 font-bold">02. Secondary Mark</h2>
            <div className="aspect-square bg-black text-white rounded-2xl flex items-center justify-center p-12 relative group overflow-hidden">
               {markUrl ? (
                <img src={markUrl} alt="Secondary Mark" className="max-w-full max-h-full object-contain invert brightness-0 grayscale" referrerPolicy="no-referrer" />
              ) : (
                <div className="animate-pulse w-24 h-24 bg-white/10 rounded-full" />
              )}
            </div>
          </div>
          <p className="text-sm text-black/50 leading-relaxed max-w-md">
            A simplified icon used for social profiles, favicons, and applications where the full logo would be illegible.
          </p>
        </div>
      </section>

      {/* Brand Personality block */}
      <section className="bg-black text-white p-16 rounded-[2rem] space-y-8">
         <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-white/40 font-bold">03. Brand Voice & Personality</h2>
         <p className="text-3xl md:text-4xl leading-snug font-serif">
           "{brand.personality}"
         </p>
      </section>

      {/* Color Palette */}
      <section className="space-y-12">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 font-bold">04. Color System</h2>
          <p className="text-sm text-black/50">Our palette reflects the core values of the brand: trust, innovation, and clarity.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {brand.colors.map((color, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div 
                className="h-48 rounded-2xl shadow-sm border border-black/5 relative group cursor-pointer"
                style={{ backgroundColor: color.hex }}
                onClick={() => copyToClipboard(color.hex, `hex-${idx}`)}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-2xl">
                   {copied === `hex-${idx}` ? <Check className="text-white" /> : <Copy className="text-white" />}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-sm tracking-tight">{color.name}</h3>
                <p className="font-mono text-xs opacity-40">{color.hex.toUpperCase()}</p>
                <p className="text-[10px] text-black/60 leading-tight pt-2">{color.usage}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-12">
        <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 font-bold">05. Typography</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Header Font */}
          <div className="space-y-8">
            <div className="border-b border-black/10 pb-8">
              <span className="text-[10px] font-mono uppercase text-black/40">Primary Headline</span>
              <h3 className="text-5xl mt-2" style={{ fontFamily: `"${brand.typography.header.font}", sans-serif` }}>
                The quick brown fox jumps over the lazy dog.
              </h3>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-sm">{brand.typography.header.font}</h4>
              <p className="text-sm text-black/50 leading-relaxed italic">{brand.typography.header.description}</p>
            </div>
          </div>

          {/* Body Font */}
          <div className="space-y-8">
            <div className="border-b border-black/10 pb-8">
              <span className="text-[10px] font-mono uppercase text-black/40">Secondary Body</span>
              <p className="text-lg mt-2 leading-relaxed" style={{ fontFamily: `"${brand.typography.body.font}", sans-serif` }}>
                Typography is the art and technique of arranging type to make written language legible, readable and appealing when displayed. The arrangement of type involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing, and adjusting the space between pairs of letters.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-sm">{brand.typography.body.font}</h4>
              <p className="text-sm text-black/50 leading-relaxed italic">{brand.typography.body.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className="pt-24 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onRestart}
            className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-serif italic text-xl hover:scale-110 transition-transform"
          >
            B
          </button>
          <span className="font-mono text-xs tracking-widest uppercase">BrandSmith © 2026</span>
        </div>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:scale-105 transition-transform"
        >
          <Download size={16} />
          Export Brand PDF
        </button>
      </footer>
    </motion.div>
  );
}
