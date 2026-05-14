/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { generateBrandIdentity, generateBrandImage, BrandIdentity } from './services/geminiService';
import Landing from './components/Landing';
import PitchDeck from './components/PitchDeck';
import BrandDashboard from './components/BrandDashboard';

export default function App() {
  const [identity, setIdentity] = React.useState<BrandIdentity | null>(null);
  const [logoUrl, setLogoUrl] = React.useState<string | undefined>();
  const [markUrl, setMarkUrl] = React.useState<string | undefined>();
  const [isLoading, setIsLoading] = React.useState(false);
  const [status, setStatus] = React.useState('Analyzing Mission');
  const [viewMode, setViewMode] = React.useState<'deck' | 'bible'>('deck');

  const handleGenerate = async (mission: string) => {
    setIsLoading(true);
    setIdentity(null);
    setLogoUrl(undefined);
    setMarkUrl(undefined);
    setViewMode('deck');
    
    try {
      setStatus('Forging Strategy');
      const result = await generateBrandIdentity(mission);
      setIdentity(result);

      // Load fonts dynamically
      const fonts = [result.typography.header.font, result.typography.body.font];
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${fonts.map(f => f.replace(/ /g, '+')).join('&family=')}&display=swap`;
      document.head.appendChild(link);

      setStatus('Designing Logo');
      const logo = await generateBrandImage(`${result.logoPrompt}, minimalist, vector style, white background`);
      setLogoUrl(logo);

      setStatus('Creating Icon');
      const mark = await generateBrandImage(`${result.secondaryMarkPrompt}, minimalist geometric icon, vector style, white background`);
      setMarkUrl(mark);

    } catch (error) {
      console.error('Generation failed:', error);
      alert('Generation failed. Please try again.');
    } finally {
      setIsLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="min-h-screen bg-obsidian transition-colors duration-1000">
      {!identity ? (
        <Landing onGenerate={handleGenerate} isLoading={isLoading} status={status} />
      ) : (
        <>
          {viewMode === 'deck' ? (
            <PitchDeck 
              brand={identity} 
              logoUrl={logoUrl} 
              markUrl={markUrl} 
              onRestart={() => setIdentity(null)} 
              onViewBible={() => setViewMode('bible')}
            />
          ) : (
            <BrandDashboard 
              brand={identity} 
              logoUrl={logoUrl} 
              markUrl={markUrl} 
              onRestart={() => setIdentity(null)} 
            />
          )}

          {/* Persistent View Toggle for non-print */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-[100] no-print">
             <button 
              onClick={() => setViewMode(viewMode === 'deck' ? 'bible' : 'deck')}
              className="px-6 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-[10px] uppercase tracking-widest font-bold backdrop-blur-md hover:bg-gold/20 transition-all"
             >
                Switch to {viewMode === 'deck' ? 'Bible View' : 'Pitch Deck'}
             </button>
          </div>
        </>
      )}
    </div>
  );
}

