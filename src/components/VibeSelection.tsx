
import { Wand2 } from 'lucide-react';
import CheckCircle from './icons/CheckCircle';

const vibes = [
  { id: 'particle_vortex', name: 'Particle Vortex' },
  { id: 'classic_spectrum', name: 'Classic Spectrum' },
  { id: 'nebula', name: 'Nebula' },
  { id: 'lofi_chill', name: 'Lofi Chill' },
  { id: 'cosmic_journey', name: 'Cosmic Journey' },
  { id: 'nature_escape', name: 'Nature Escape' },
  { id: 'liquid_aura', name: 'Liquid Aura' },
  { id: 'arpeggio', name: 'Arpeggio' },
];

interface VibeSelectionProps {
  selectedVibe: string;
  onVibeChange: (vibe: string) => void;
}

export default function VibeSelection({ selectedVibe, onVibeChange }: VibeSelectionProps) {

  return (
    <div id="vibe-selection-container">
      <h2 className="text-sm font-semibold tracking-tight mb-2 text-[--text-secondary] uppercase">3. Vibe</h2>
      <div className="grid grid-cols-2 gap-3">
        {vibes.map((vibe) => (
          <button
            key={vibe.id}
            onClick={() => onVibeChange(vibe.name)}
            className={`relative p-3 text-sm text-left rounded-md transition-all duration-200 ${selectedVibe === vibe.name ? 'bg-[--accent-color] text-white ring-2 ring-white/50' : 'bg-slate-700/50 text-[--text-secondary] hover:bg-slate-700/80 hover:text-[--text-primary]'}`}>
            {vibe.name}
            {selectedVibe === vibe.name && (
              <CheckCircle className="w-5 h-5 absolute top-2 right-2 text-white" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
