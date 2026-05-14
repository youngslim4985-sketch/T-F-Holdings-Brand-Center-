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

export default function App() {
  const [identity, setIdentity] = React.useState<BrandIdentity | null>(null);
  const [logoUrl, setLogoUrl] = React.useState<string | undefined>();
  const [markUrl, setMarkUrl] = React.useState<string | undefined>();
  const [isLoading, setIsLoading] = React.useState(false);
  const [status, setStatus] = React.useState('Analyzing Mission');

  const handleGenerate = async (mission: string) => {
    setIsLoading(true);
    setIdentity(null);
    setLogoUrl(undefined);
    setMarkUrl(undefined);
    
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
        <PitchDeck 
          brand={identity} 
          logoUrl={logoUrl} 
          markUrl={markUrl} 
          onRestart={() => setIdentity(null)} 
        />
      )}
    </div>
  );
}

